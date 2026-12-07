import { personalizationStore } from '../lib/personalizationStore';

const WEB3FORMS_KEY = "b28972bc-8e15-4fe5-86b7-82b12ee0e82b";
const WEB3FORMS_URL = "https://api.web3forms.com/submit";

export const emailService = {
    sendLeadNotification: async (lead: {
        name: string;
        phone: string;
        email?: string;
        message?: string;
        project?: string;
        source?: string;
    }) => {
        const history = personalizationStore.getHistory();
        const behavioralContext = {
            intentScore: history.intentScore || 0,
            sentiment: history.sentiment,
            lastSector: history.lastSector,
            viewCount: history.recentlyViewed.length,
            viewedItems: history.recentlyViewed.join(', ')
        };

        // Lead Rating Logic
        let stars = "★";
        if (behavioralContext.intentScore > 500) stars = "★★★★★";
        else if (behavioralContext.intentScore > 300) stars = "★★★★";
        else if (behavioralContext.intentScore > 150) stars = "★★★";
        else if (behavioralContext.intentScore > 50) stars = "★★";

        const isPremium = lead.project?.toLowerCase().includes('4bhk') || 
                          lead.project?.toLowerCase().includes('4-bhk') ||
                          lead.project?.toLowerCase().includes('24k') ||
                          lead.message?.toLowerCase().includes('4bhk');

        const subjectTag = isPremium ? "★ PLATINUM ★" : stars;
        const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

        const payload = {
            access_key: WEB3FORMS_KEY,
            subject: `${subjectTag} Lead: ${lead.name} | ${lead.project || 'Life Republic'}`,
            from_name: "Life Republic Portal",
            "Full Name": lead.name,
            "Mobile Number": lead.phone,
            "Email Address": lead.email || 'N/A',
            "Project Interest": lead.project || 'Life Republic Township',
            "Source": lead.source || window.location.hostname,
            "Timestamp": timestamp,
            "Message/Details": lead.message || 'No additional message'
        };

        const formData = new FormData();
        Object.entries(payload).forEach(([key, value]) => {
            formData.append(key, String(value));
        });

        let emailSent = false;

        // === TIER 1: Edge Cloudflare Function (/api/leads) ===
        try {
            const edgeRes = await fetch("/api/leads", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: lead.name,
                    phone: lead.phone,
                    email: lead.email,
                    cluster: lead.project,
                    message: lead.message,
                    source: lead.source || (typeof window !== 'undefined' ? window.location.hostname : 'Life Republic')
                })
            });

            if (edgeRes.ok) {
                const result = await edgeRes.json();
                if (result.success) {
                    emailSent = true;
                    console.log("[Email Tier 1] Edge /api/leads dispatch successful.");
                }
            }
        } catch (edgeErr) {
            console.warn("[Email Tier 1] Edge /api/leads failed:", edgeErr);
        }

        // === TIER 2: Opaque Web3Forms Relay (Zero Email Exposure on Client) ===
        if (!emailSent) {
            try {
                const response = await fetch(WEB3FORMS_URL, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    const result = await response.json().catch(() => null);
                    if (!result || result.success !== false) {
                        emailSent = true;
                        console.log("[Email Tier 2] Web3Forms relay dispatch successful.");
                    }
                } else {
                    console.warn("[Email Tier 2] Relay returned non-success:", response.status);
                }
            } catch (error) {
                console.error("[Email Tier 2] Relay dispatch failed:", error);
            }
        }

        return emailSent;
    }
};
