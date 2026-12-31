import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MapPin, Navigation, CheckCircle2, ArrowRight } from 'lucide-react';
import { SEO } from '../components/seo/SEO';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { api } from '../services/api';


export const Contact: React.FC = () => {

    const contactSchemas = [
        {
            "@context": "https://schema.org",
            "@type": "RealEstateAgent",
            "name": "Kolte Patil Life Republic Sales Office",
            "alternateName": [
                "Life Republic Sales Office",
                "Life Republic Main Office Mulshi",
                "Kolte Patil Sales Office Hinjewadi",
                "Life Republic Experience Centre",
                "Life Republic Booking Office"
            ],
            "image": "https://life-republic.in/images/gallery/eros/master-layout.webp",
            "url": "https://life-republic.in/contact",
            "telephone": "+91-7744009295",
            "priceRange": "₹78L - ₹3.5Cr",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "Life Republic Township, Marunji Road",
                "addressLocality": "Hinjewadi, Pune",
                "addressRegion": "Maharashtra",
                "postalCode": "411057",
                "addressCountry": "IN"
            },
            "geo": {
                "@type": "GeoCoordinates",
                "latitude": 18.6186,
                "longitude": 73.7147
            },
            "hasMap": "https://maps.google.com/?cid=1236873151214041762",
            "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday"
                ],
                "opens": "09:00",
                "closes": "19:00"
            }
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "Where is the Kolte Patil Life Republic Sales Office located?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "The official Kolte Patil Life Republic Sales Office and VIP Experience Centre is situated at Life Republic Township, Marunji Road, Hinjewadi, Pune 411057 (Mulshi Taluka). Dedicated customer parking and EV charging are available on-site."
                    }
                },
                {
                    "@type": "Question",
                    "name": "What are the sales office timings and visit schedule?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "The sales office is open 7 days a week from 9:00 AM to 7:00 PM for project walkthroughs, sample flat visits across Atmos, Aros, Echoes, 24K Espada, and direct developer pricing consultations."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Can I book a VIP site visit with complimentary cab pickup?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes, prospective buyers can book a complimentary doorstep VIP cab pickup and return service anywhere in Pune and PCMC through the sales office appointment desk."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Are direct developer discounts available at the sales office?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes, visiting the official sales office unlocks zero brokerage direct developer inventory, pre-launch spot offers, flexible payment schedules, and complete MahaRERA documentation transparency."
                    }
                }
            ]
        }
    ];

    return (
        <div className="pt-4">
            <SEO
                title="Kolte Patil Life Republic Sales Office | Contact & Visit"
                description="Official Kolte Patil Life Republic Sales Office & Experience Centre, Survey No. 74 Marunji, Hinjewadi Pune. Open daily 9 AM – 7 PM. Book VIP site visit & cost sheets."
                keywords="Life Republic Contact No, Kolte Patil Sales Office Hinjewadi, Life Republic Address, Site Visit Life Republic, Booking Office Hinjewadi, life republic sales office or main office mulshi"
                canonical="/contact"
                schema={contactSchemas}
            />
            <section className="bg-white text-[#202124] pt-24 pb-12">
                <div className="container mx-auto px-4 text-center">
                    <motion.h1
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-sans font-bold text-[#202124] mb-6"
                    >
                        Contact Kolte Patil Life Republic Sales &amp; Township Desk, Hinjewadi
                    </motion.h1>
                    <p className="text-xl max-w-2xl mx-auto text-[#5F6368]">
                        Connect with the Marunji–Hinjewadi Experience Centre for direct unit availability, MahaRERA documents, floor plans, and site visits across all 16 clusters.
                    </p>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-3xl font-sans font-bold text-[#202124] mb-6">Get in Touch</h2>
                            <p className="text-gray-600 text-lg">
                                Have questions? Our experts are here to help you navigate your home buying journey.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center rainbow-text-clip font-bold flex-shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-[#202124] mb-2">Visit Us</h3>
                                    <p className="text-gray-600">Life Republic Township, Marunji, Hinjawadi, Pune, Maharashtra 411057</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center rainbow-text-clip font-bold flex-shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-[#202124] mb-2">Digital Sales Desk</h3>
                                    <p className="text-gray-600">Submit an enquiry to request an instant callback from our advisors.</p>
                                    <p className="text-[#5F6368] text-sm mt-2">Mon - Sun: 9:00 AM - 7:00 PM</p>
                                </div>
                            </div>


                            <div className="mt-8 rounded-xl overflow-hidden shadow-lg border border-gray-200 h-[300px]">
                                <iframe 
                                    src="https://maps.google.com/maps?q=Kolte-Patil%20Life%20Republic%2C%20Marunji%2C%20Pune&t=m&z=15&output=embed&iwloc=near" 
                                    width="100%" 
                                    height="100%" 
                                    style={{ border: 0 }} 
                                    allowFullScreen={true} 
                                    loading="lazy" 
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Google Maps Location of Kolte Patil Life Republic"
                                ></iframe>
                            </div>
                            <div className="mt-4">
                                <a 
                                    href="https://www.google.com/maps/dir//Life+Republic+Sales+Office+Or+Main+Office,+Survey+No.+74+Hinjawadi+-+Marunji,+Hinjawadi+-+Kasarsai+Rd,+Taluka,+Mulshi,+Maharashtra+411033/@18.6459725,73.7360171,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bc2ba5053b55b4b:0x14d3205e23f3f5f7!2m2!1d73.7093735!2d18.6182576?entry=ttu&g_ep=EgoyMDI2MDkyMy4wIKXMDSoASAFQAw%3D%3D"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-3 w-full bg-[#1A73E8] hover:bg-[#1557B0] text-white py-4 rounded-xl font-bold transition-colors shadow-lg"
                                >
                                    <Navigation className="w-5 h-5" />
                                    Get Directions to Sales Office
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="p-0">
                        <ContactForm />
                    </div>
                </div>
            </section>

            <section className="py-12 bg-[#F8F9FA]">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto rounded-[28px] border border-gray-200 bg-white p-8 md:p-10 mb-8">
                        <h2 className="text-2xl md:text-3xl font-sans font-bold text-[#202124] mb-4">
                            What You Can Verify at the Kolte Patil Life Republic Experience Centre
                        </h2>
                        <p className="text-[#5F6368] leading-relaxed mb-4">
                            Located at Survey No. 74 in Marunji, Hinjewadi, the Experience Centre gives homebuyers guided tours across sample flats, the 150-foot spine avenue, Anisha Global School, and the 3.5-acre Urban Park. You can compare MahaRERA schedules across Sector R10 (Canvas, Atmos, Aros), Qrious, Echoes, Duet, ORO Avenue, 24K Espada, Sound of Soul, and Nora Plots with full payment schedule clarity.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Link to="/life-republic-sales-office-hinjewadi" className="text-sm font-semibold text-amber-800 underline">Full Mulshi Sales Office Directions</Link>
                            <Link to="/projects" className="text-sm font-semibold text-[#202124] underline">Explore All 16 Township Sectors</Link>
                            <Link to="/township-guide" className="text-sm font-semibold text-[#202124] underline">390-Acre Masterplan Guide</Link>
                            <Link to="/location" className="text-sm font-semibold text-[#202124] underline">Directions &amp; Hinjewadi Transit Map</Link>
                        </div>
                    </div>

                    <EcosystemDirectory
                        theme="light"
                        heading="Select a Cluster Before Your Township Site Visit"
                        subheading="Compare carpet areas, RERA IDs, possession windows, and sector highlights across the entire Life Republic portfolio."
                    />
                </div>
            </section>
        </div>
    );
};

const ContactForm: React.FC = () => {
    const [formData, setFormData] = React.useState({
        name: '',
        phone: '',
        email: '',
        cluster: '',
        configuration: '',
        message: '',
        _hp: ''
    });
    const [loading, setLoading] = React.useState(false);
    const [success, setSuccess] = React.useState(false);
    const [error, setError] = React.useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (loading) return;
        setError('');
        setLoading(true);
        try {
            await api.leads.create({
                name: formData.name,
                phone: formData.phone,
                email: formData.email,
                _hp: formData._hp,
                cluster: formData.cluster || "Life Republic General Enquiry",
                configuration: formData.configuration || "All Typologies",
                message: formData.message,
                source: "Official Contact Page",
                enquiryType: "Contact Page Message",
                url: typeof window !== 'undefined' ? window.location.href : 'https://life-republic.in/contact'
            });

            setSuccess(true);
            setTimeout(() => {
                const message = encodeURIComponent(`Hi, I'm ${formData.name}. I just sent an enquiry for Kolte Patil Life Republic ${formData.cluster || ''} ${formData.configuration || ''}. Please share brochure and price details.`);
                window.open(`https://wa.me/919370552525?text=${message}`, '_blank');
                setFormData({ name: '', phone: '', email: '', cluster: '', configuration: '', message: '', _hp: '' });
                setSuccess(false);
            }, 1500);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Unable to send request right now. Please check your details.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-8 text-center bg-[#0F1115] rounded-[2rem] border border-white/10 shadow-2xl">
                <div className="w-20 h-20 bg-accent/20 text-accent rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                </div>
                <h3 className="text-3xl font-sans font-bold text-white mb-2">Request Verified</h3>
                <p className="text-white/50 text-sm">Transferring you to our secure WhatsApp concierge...</p>
            </div>
        );
    }

    return (
        <form
            className="space-y-8 bg-[#0F1115] p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-2xl relative overflow-hidden"
            onSubmit={handleSubmit}
            toolname="contact_life_republic_sales"
            tooldescription="Send an official buyer enquiry, cluster availability request, or site visit request to Kolte Patil Life Republic Hinjewadi."
        >
            <input type="text" name="_honey" value={formData._hp} onChange={e => setFormData({ ...formData, _hp: e.target.value })} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[100px] pointer-events-none rounded-full"></div>
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative group">
                    <input
                        id="contact-name" required type="text" placeholder=" "
                        toolparamdescription="Full name of the prospective buyer"
                        className="peer w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-accent transition-colors placeholder-transparent"
                        value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                    <label htmlFor="contact-name" className="absolute left-0 top-3 text-white/40 text-sm transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-accent peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:text-white/40 peer-valid:uppercase peer-valid:tracking-widest cursor-text">
                        Full Name *
                    </label>
                </div>
                <div className="relative group">
                    <input
                        id="contact-phone" required type="tel" pattern="[+0-9\s\-]{10,16}" title="Enter a valid 10-digit mobile number" placeholder=" "
                        toolparamdescription="10-digit contact mobile number"
                        className="peer w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-accent transition-colors placeholder-transparent"
                        value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    />
                    <label htmlFor="contact-phone" className="absolute left-0 top-3 text-white/40 text-sm transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-accent peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:text-white/40 peer-valid:uppercase peer-valid:tracking-widest cursor-text">
                        Phone Number *
                    </label>
                </div>
            </div>

            <div className="relative z-10 group">
                <input
                    id="contact-email" required type="email" placeholder=" "
                    className="peer w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-accent transition-colors placeholder-transparent"
                    value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
                <label htmlFor="contact-email" className="absolute left-0 top-3 text-white/40 text-sm transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-accent peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:text-white/40 peer-valid:uppercase peer-valid:tracking-widest cursor-text">
                    Email Address *
                </label>
            </div>
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                <div className="relative">
                    <select
                        required
                        className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
                        value={formData.cluster}
                        onChange={e => setFormData({ ...formData, cluster: e.target.value })}
                    >
                        <option value="" disabled className="bg-[#0F1115]">Select Cluster</option>
                        <option value="Qrious" className="bg-[#0F1115]">Qrious</option>
                        <option value="Canvas" className="bg-[#0F1115]">Canvas</option>
                        <option value="Atmos" className="bg-[#0F1115]">Atmos</option>
                        <option value="Aros" className="bg-[#0F1115]">Aros</option>
                        <option value="Echoes" className="bg-[#0F1115]">Echoes</option>
                        <option value="Espada" className="bg-[#0F1115]">Espada</option>
                        <option value="Duet" className="bg-[#0F1115]">Duet</option>
                    </select>
                    <label className="absolute left-0 -top-4 text-[10px] text-white/40 uppercase tracking-widest">Cluster *</label>
                </div>
                <div className="relative">
                    <select
                        required
                        className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
                        value={formData.configuration}
                        onChange={e => setFormData({ ...formData, configuration: e.target.value })}
                    >
                        <option value="" disabled className="bg-[#0F1115]">Select Config</option>
                        <option value="2 BHK" className="bg-[#0F1115]">2 BHK</option>
                        <option value="3 BHK" className="bg-[#0F1115]">3 BHK</option>
                        <option value="4 BHK" className="bg-[#0F1115]">4 BHK</option>
                        <option value="Row House / Villa" className="bg-[#0F1115]">Row House / Villa</option>
                        <option value="Plot" className="bg-[#0F1115]">Bungalow Plot</option>
                    </select>
                    <label className="absolute left-0 -top-4 text-[10px] text-white/40 uppercase tracking-widest">Configuration *</label>
                </div>
            </div>

            <div className="relative z-10 group pt-2">
                <textarea
                    id="contact-message" required placeholder=" "
                    className="peer w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-accent transition-colors placeholder-transparent resize-none h-24"
                    value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
                <label htmlFor="contact-message" className="absolute left-0 top-3 text-white/40 text-sm transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-accent peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:text-white/40 peer-valid:uppercase peer-valid:tracking-widest cursor-text">
                    Your Requirements *
                </label>
            </div>

            <p className="text-[11px] text-white/50 leading-relaxed text-center pt-2">
                🔒 By submitting, you agree to our{' '}
                <Link to="/privacy-policy" className="underline text-amber-400 hover:text-white">
                    Privacy Policy
                </Link>{' '}
                and authorize our authorized sales representatives to contact you via Call, SMS, or WhatsApp (overriding NDNC/DND).
            </p>

            {error && (
                <div className="relative z-10 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-xs text-center">
                    {error}
                </div>
            )}

            <button 
                type="submit" 
                disabled={loading}
                className="relative z-10 w-full py-4 rounded-xl text-xs font-bold tracking-widest uppercase shadow-2xl flex items-center justify-center gap-3 bg-white text-black hover:bg-accent hover:text-white transition-all duration-500 disabled:opacity-50 group"
            >
                {loading ? 'Authenticating...' : 'Send Secure Request'}
                {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
            </button>
        </form>
    );
};