import React from 'react';
import { FileText } from 'lucide-react';
import { SEO } from '../../components/seo/SEO';

export const TermsOfService: React.FC = () => {
    return (
        <div className="pt-28 pb-24 bg-[#0a0a0a] min-h-[75vh]">
            <SEO
                title="Terms of Service | Kolte Patil Life Republic Hinjewadi"
                description="Terms of Service and Conditions of Use for the Kolte Patil Life Republic website."
                canonical="/terms-of-service"
            />
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="bg-[#151822] border border-white/20 rounded-3xl p-8 md:p-12 shadow-sm">
                    <div className="flex items-center gap-4 mb-8 text-[#E5C07B] font-bold">
                        <FileText size={32} />
                        <h1 className="text-3xl md:text-4xl font-sans font-bold text-white">Terms of Service</h1>
                    </div>
                    
                    <div className="prose prose-lg prose-invert prose-headings:font-sans prose-headings:text-white max-w-none text-gray-300">
                        <p>Last updated: December 21, 2026</p>
                        
                        <h2>1. Agreement to Terms</h2>
                        <p>By accessing this website, you agree to be bound by these Terms and Conditions of Use, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>

                        <h2>2. Use License</h2>
                        <p>Permission is granted to temporarily download one copy of the materials (information or software) on this website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.</p>

                        <h2>3. Intellectual Property</h2>
                        <p>All content on this website, including but not limited to text, graphics, logos, images, floor plans, and digital downloads, is the property of Kolte Patil Developers Ltd or its content suppliers and is protected by Indian and international copyright laws.</p>

                        <h2>4. Limitations</h2>
                        <p>In no event shall Kolte Patil Developers Ltd or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on this website.</p>

                        <h2>5. Lead Generation &amp; Communication</h2>
                        <p>By submitting your contact information on this website, you expressly consent to receive communications from our authorized sales team via phone calls, SMS, WhatsApp, and email regarding Kolte Patil Life Republic and affiliated real estate projects, overriding any NDNC/DND registration.</p>

                        <h2>6. MahaRERA Disclosures &amp; Project Specifications</h2>
                        <p>All residential and plotted clusters inside Kolte Patil Life Republic (Marunji–Hinjewadi, Pune) carry independent MahaRERA registrations (including PM1261012502409, P52100077008, P52100079424, P52100079623, P52100051765, P52100047921, P52100027629, P52100022278, and P52100002646). Indicative prices exclude statutory stamp duty, registration, GST, and maintenance charges, which are payable as per Maharashtra government norms and the final Agreement for Sale.</p>

                        <h2>7. Governing Law &amp; Statutory Jurisdiction</h2>
                        <p>Any claim or dispute relating to this website or digital inquiry portal shall be governed exclusively by the laws of India without regard to conflict-of-law principles, and the competent courts and RERA adjudicating authorities in Pune, Maharashtra shall exercise exclusive jurisdiction. Authorized MahaRERA Channel Partner ID: A0321262401295.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
