import React from 'react';
import { Shield } from 'lucide-react';
import { SEO } from '../../components/seo/SEO';

export const PrivacyPolicy: React.FC = () => {
    return (
        <div className="pt-28 pb-24 bg-[#0a0a0a] min-h-[75vh]">
            <SEO
                title="Privacy Policy | Kolte Patil Life Republic Hinjewadi"
                description="Privacy Policy and Data Protection guidelines for Kolte Patil Life Republic. Read how we protect your information."
                canonical="/privacy-policy"
            />
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="bg-[#151822] border border-white/20 rounded-3xl p-8 md:p-12 shadow-sm">
                    <div className="flex items-center gap-4 mb-8 text-[#E5C07B] font-bold">
                        <Shield size={32} />
                        <h1 className="text-3xl md:text-4xl font-sans font-bold text-white">Privacy Policy</h1>
                    </div>
                    
                    <div className="prose prose-lg prose-invert prose-headings:font-sans prose-headings:text-white max-w-none text-gray-300">
                        <p>Last updated: December 21, 2026</p>
                        
                        <h2>1. Information Collection</h2>
                        <p>When you use our website, we may collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our products and services, such as:</p>
                        <ul>
                            <li>Name and Contact Data (Phone number, Email address)</li>
                            <li>IP address and browser characteristics</li>
                            <li>Interaction data via cookies (See our Cookie Policy)</li>
                        </ul>

                        <h2>2. How We Use Your Information</h2>
                        <p>We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations. Specifically:</p>
                        <ul>
                            <li>To facilitate account creation and logon process.</li>
                            <li>To send you marketing and promotional communications regarding Kolte Patil Life Republic projects.</li>
                            <li>To respond to your inquiries and offer support.</li>
                        </ul>

                        <h2>3. Google Analytics & Advertising</h2>
                        <p>We use Google Analytics and Google Ads to understand our audience and deliver relevant advertisements. Google may use cookies to serve ads based on your prior visits to our website. You may opt out of personalized advertising by visiting the <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Preferences Portal</a>.</p>

                        <h2>4. Non-Disclosure & No Sale of Personal Data</h2>
                        <p>We strictly do not sell, rent, trade, or share your personally identifiable information with third-party advertisers or unauthorized external brokers. Your details are used solely by our authorized project sales relationship managers to provide you with the requested property brochures, price lists, and site visit scheduling.</p>

                        <h2>5. Communication Consent & DND Regulations</h2>
                        <p>By submitting your telephone number on our website forms, you expressly grant permission to our sales desk to reach out via phone calls, SMS, and WhatsApp messages regarding project availability and booking appointments, overriding any prior registration on the National Do Not Call (NDNC) registry or Telecom Do Not Disturb (DND) registry.</p>

                        <h2>6. Data Retention &amp; Deletion Requests (India DPDP Act 2023)</h2>
                        <p>In accordance with the Digital Personal Data Protection Act, 2023 (India), you have the right to request access, correction, grievance redressal, or immediate erasure of the personal data we hold about you from our advisory records. To exercise these rights, please email us at privacy@life-republic.in with the subject line &ldquo;Data Deletion Request&rdquo;.</p>

                        <h2>7. Google Consent Mode v2 &amp; Cookie Governance</h2>
                        <p>We implement Google Consent Mode v2 (<code>ad_storage</code>, <code>ad_user_data</code>, <code>ad_personalization</code>, <code>analytics_storage</code>) defaulting to denied until you grant explicit consent via our cookie governance controls. Declining non-essential storage does not affect your access to project information, floor plans, or site-visit scheduling.</p>

                        <h2>7. Data Security</h2>
                        <p>We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. All data transmission is encrypted via 256-bit SSL/TLS protocol.</p>

                        <h2>8. Contact Us</h2>
                        <p>If you have questions or comments about this policy, you may contact our Data Protection Officer at privacy@life-republic.in or visit our Experience Centre at Life Republic Township, Marunji Road, Hinjewadi, Pune 411057.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
