import { projectsRegistry } from '../data/projects';
import { captureAttributionContext } from '../utils/buyer-session';

export interface LeadSubmission {
    name: string;
    phone: string;
    email?: string;
    cluster?: string;
    project_id?: string;
    configuration?: string;
    enquiryType?: string;
    type?: string;
    message?: string;
    source?: string;
    url?: string;
    _hp?: string;
}

export function validateAndNormalizePhone(rawPhone: string): string {
    const digits = String(rawPhone || '').replace(/\D+/g, '');
    const normalized = digits.length > 10 && digits.startsWith('91') ? digits.slice(-10) : digits;
    if (normalized.length < 10 || normalized.length > 15) {
        throw new Error('Please enter a valid 10-digit mobile number.');
    }
    const last10 = normalized.slice(-10);
    if (/^(\d)\1+$/.test(last10) || last10 === '1234567890' || last10 === '0123456789' || last10 === '9876543210') {
        throw new Error('Please enter an active mobile number.');
    }
    return normalized;
}

export const api = {
    leads: {
        create: async (lead: LeadSubmission) => {
            try {
                if (lead._hp && String(lead._hp).trim()) {
                    throw new Error('Invalid submission.');
                }
                const leadName = lead.name?.trim() || '';
                if (leadName.length < 2) {
                    throw new Error('Please enter your full name.');
                }
                const leadPhone = validateAndNormalizePhone(lead.phone || '');
                const leadEmail = lead.email?.trim() || 'Not Provided';
                if (leadEmail && !/^not provided$/i.test(leadEmail) && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(leadEmail)) {
                    throw new Error('Please enter a valid email address.');
                }
                const clusterName = lead.cluster || lead.project_id || 'Kolte Patil Life Republic';
                const config = lead.configuration || '2 / 3 BHK';
                const purpose = lead.enquiryType || lead.type || 'Site Visit & Pricing Inquiry';
                const currentUrl = lead.url || (typeof window !== 'undefined' ? window.location.href : 'https://life-republic.in');
                const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

                // Store only non-PII submission receipt in sessionStorage (zero plaintext phone/email in localStorage)
                try {
                    if (typeof window !== 'undefined' && window.sessionStorage) {
                        const existing = JSON.parse(window.sessionStorage.getItem('lr_lead_receipts') || '[]');
                        existing.unshift({ cluster: clusterName, configuration: config, purpose, timestamp });
                        window.sessionStorage.setItem('lr_lead_receipts', JSON.stringify(existing.slice(0, 10)));
                        window.localStorage?.removeItem('lr_leads_backup');
                    }
                } catch {
                    // Ignore storage restrictions in private browsing
                }

                const attribution = captureAttributionContext();

                const leadPayload = {
                    name: leadName,
                    phone: leadPhone,
                    email: leadEmail,
                    cluster: clusterName,
                    configuration: config,
                    enquiryType: purpose,
                    message: lead.message || 'Requesting brochure, pricing, and site visit details.',
                    source: lead.source || 'Website Modal',
                    url: currentUrl,
                    attribution
                };

                let dispatched = false;
                let emailOrSheetConfirmed = false;
                let validationError: string | null = null;

                // TIER 1: Edge Server-Side Cloudflare Function (/api/leads -> D1 + Apps Script CRM/MailApp + FormSubmit)
                try {
                    const edgeResponse = await fetch('/api/leads', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify(leadPayload)
                    });

                    if (edgeResponse.ok) {
                        const edgeResult = await edgeResponse.json();
                        if (edgeResult.success && edgeResult.dispatched !== false) {
                            dispatched = true;
                            emailOrSheetConfirmed = Boolean(
                                edgeResult.channels?.email ||
                                edgeResult.channels?.appsScriptEmail ||
                                edgeResult.channels?.googleSheet
                            );
                        }
                    } else if (edgeResponse.status === 400) {
                        const errJson = await edgeResponse.json().catch(() => null);
                        validationError = errJson?.error || 'Please check your submitted name, phone, and email details.';
                    }
                } catch {
                    dispatched = false;
                }

                if (validationError) {
                    throw new Error(validationError);
                }

                // TIER 2: Opaque Web3Forms Fallback Dispatch (when /api/leads fails OR neither email nor Sheet confirmed)
                if (!emailOrSheetConfirmed) {
                    try {
                        const web3FormsBody: Record<string, string> = {
                            access_key: 'b28972bc-8e15-4fe5-86b7-82b12ee0e82b',
                            subject: `LEAD: ${leadName} - ${clusterName} (${config})`,
                            from_name: 'Life Republic Portal',
                            'Applicant Name': leadName,
                            'Mobile Number': leadPhone,
                            'Email Address': leadEmail,
                            'Interested Cluster': clusterName,
                            'Configuration': config,
                            'Inquiry Category': purpose,
                            'Customer Message': lead.message || 'Requesting brochure, pricing, and site visit details.',
                            'Source Touchpoint': lead.source || 'Website Modal',
                            'Submission Timestamp (IST)': timestamp,
                            'Page Origin URL': currentUrl
                        };

                        if (lead.email && lead.email.includes('@')) {
                            web3FormsBody.replyto = lead.email;
                        }

                        const response = await fetch('https://api.web3forms.com/submit', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'Accept': 'application/json'
                            },
                            body: JSON.stringify(web3FormsBody)
                        });

                        const w3Json = await response.json().catch(() => null);
                        if (response.ok && (!w3Json || w3Json.success !== false)) {
                            dispatched = true;
                        }
                    } catch {
                        // Fail gracefully without exposing relay keys
                    }
                }

                if (!dispatched) {
                    throw new Error('Unable to transmit enquiry right now. Please try again or reach us directly on WhatsApp.');
                }

                // Fire Google Ads & Analytics Conversion Event when gtag is initialized
                const gtagFn = (window as { gtag?: (...args: unknown[]) => void }).gtag;
                if (typeof window !== 'undefined' && typeof gtagFn === 'function') {
                    try {
                        gtagFn('event', 'generate_lead', {
                            event_category: 'Lead Generation',
                            event_label: `${clusterName} - ${config}`,
                            utm_source: attribution.utm_source || undefined,
                            utm_campaign: attribution.utm_campaign || undefined,
                            gclid: attribution.gclid || undefined,
                            value: 1.0,
                            currency: 'INR'
                        });
                    } catch {
                        // Ignore analytics hook errors
                    }
                }

                return { success: true, message: 'Lead submitted successfully' };
            } catch (error) {
                console.error('Lead Capture Error:', error);
                throw error;
            }
        }
    },
    projects: {
        getAll: async () => projectsRegistry,
        getById: async (id: string) => {
            const proj = projectsRegistry.find(p => p.id === id);
            if (!proj) throw new Error('Project not found');
            return proj;
        },
        getFeatured: async (limit = 3) => projectsRegistry.slice(0, limit)
    },
    amenities: {
        getAll: async () => [
            { id: 1, name: 'Clubhouse', title: 'Clubhouse', description: 'World-class clubhouse with modern recreational amenities', icon: 'Home', image_url: '/images/gallery/clubhouse.webp', order: 1 },
            { id: 2, name: 'Swimming Pool', title: 'Swimming Pool', description: 'Olympic size pool with sun deck', icon: 'Droplets', image_url: '/images/homeaminities/aminities/1714995818Swimming-pool.webp', order: 2 },
            { id: 3, name: 'Gymnasium', title: 'Gymnasium', description: 'High-tech fitness studio & cardio arena', icon: 'Dumbbell', image_url: '/images/homeaminities/aminities/1708779581amenities-02.webp', order: 3 },
            { id: 4, name: 'Kids Play Area', title: 'Kids Play Area', description: 'Dedicated safe interactive outdoor zones', icon: 'Smile', image_url: '/images/homeaminities/aminities/boulevard-1.webp', order: 4 },
        ]
    }
};
