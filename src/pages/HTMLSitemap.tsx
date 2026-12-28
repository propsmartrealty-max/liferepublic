import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/seo/SEO';
import { EcosystemDirectory } from '../components/seo/EcosystemDirectory';
import { projectsRegistry as projects } from '../data/projects';
import { ID_TO_SLUG } from '../data/slug-registry';
import { supabase } from '../lib/supabase';
import { RESEARCH_ARTIFACTS } from '../data/artifacts';
import { FAQ_TOPICS } from '../data/faq-encyclopedia';
import localBlogs from '../data/blogs.json';
import { INSIGHTS_DATA } from '../data/market-reports';
import { pseoRegistry } from '../data/pseo-registry';

const pseoSlugs = Object.keys(pseoRegistry);

export const HTMLSitemap: React.FC = () => {
    const [posts, setPosts] = React.useState<any[]>([]);

    React.useEffect(() => {
        const fetchPosts = async () => {
            const { data } = await supabase.from('posts').select('slug, title').eq('published', true);
            if (data) setPosts(data);
        };
        fetchPosts();
    }, []);

    return (
        <div className="pt-4 pb-24 bg-[#F8F9FA] min-h-[75vh]">
                        <SEO
                title="Sitemap | Kolte Patil Life Republic Hinjewadi Pune"
                description="Navigate through all projects, locations, and property configurations available at Kolte Patil Life Republic Township, Hinjewadi, Pune."
                canonical="/sitemap"
            />

            <div className="container mx-auto px-4 mt-12">
                <h1 className="text-4xl md:text-5xl font-sans font-bold text-[#202124] mb-4">Kolte Patil Life Republic Hinjewadi Site Directory</h1>
                <p className="text-[#5F6368] text-base max-w-4xl mb-10 leading-relaxed">
                    Browse every official landing page, MahaRERA-registered residential cluster (Qrious, Echoes, Atmos, Canvas, Aros, Duet, 24K Espada, Sound of Soul, Nora Bungalow Plots, ORO Avenue, Arezo, Universe, i-Towers Exente), location guide, market report, and buyer resource inside the 390-acre Marunji–Hinjewadi township ecosystem.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    
                    {/* Core Pages */}
                    <div>
                        <h2 className="text-xl font-bold text-[#202124] border-b border-white/20 pb-2 mb-4 tracking-tight font-medium text-[10px]">Main Navigation</h2>
                        <ul className="space-y-3">
                            <li><Link to="/" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Home</Link></li>
                            <li><Link to="/about" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">About Us</Link></li>
                            <li><Link to="/projects" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">All Projects</Link></li>
                            <li><Link to="/amenities" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Township Amenities</Link></li>
                            <li><Link to="/location" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Location Highlights</Link></li>
                            <li><Link to="/contact" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Township Resources */}
                    <div>
                        <h2 className="text-xl font-bold text-[#202124] border-b border-white/20 pb-2 mb-4 tracking-tight font-medium text-[10px]">Resources & Guides</h2>
                        <ul className="space-y-3">
                            <li><Link to="/township-guide" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Ultimate Township Guide</Link></li>
                            <li><Link to="/township-intelligence" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Township Intelligence</Link></li>
                            <li><Link to="/nri-corner" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">NRI Corner</Link></li>
                            <li><Link to="/nri-investment-guide" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">NRI Investment Guide</Link></li>
                            <li><Link to="/connectivity" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Connectivity Hub</Link></li>
                            <li><Link to="/lifestyle" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Life at Life Republic</Link></li>
                            <li><Link to="/sustainability" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Sustainability</Link></li>
                            <li><Link to="/community-hub" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Community Hub</Link></li>
                            <li><Link to="/testimonials" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Resident Reviews</Link></li>
                        </ul>
                    </div>

                    {/* Project Portfolio */}
                    <div>
                        <h2 className="text-xl font-bold text-[#202124] border-b border-white/20 pb-2 mb-4 tracking-tight font-medium text-[10px]">Property Portfolio</h2>
                        <ul className="space-y-3">
                            {projects.map(p => (
                                <li key={p.id}>
                                    <Link to={`/projects/${ID_TO_SLUG[p.id] || p.id}`} className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors text-sm font-medium">
                                        {p.title.split('|')[0]}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Property Configurations */}
                    <div>
                        <h2 className="text-xl font-bold text-[#202124] border-b border-white/20 pb-2 mb-4 tracking-tight font-medium text-[10px]">By Configuration</h2>
                        <ul className="space-y-3">
                            <li><Link to="/2-bhk-flats-in-hinjewadi" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">2 BHK Flats Hinjewadi</Link></li>
                            <li><Link to="/2-bhk-flats-in-pune" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">2 BHK Flats Across Pune (67 Zones)</Link></li>
                            <li><Link to="/3-bhk-flats-in-hinjewadi" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">3 BHK Flats Hinjewadi</Link></li>
                            <li><Link to="/3-bhk-flats-in-pune" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">3 BHK Flats Across Pune (67 Zones)</Link></li>
                            <li><Link to="/4-bhk-flats-in-hinjewadi" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">4 BHK Luxury Flats Hinjewadi</Link></li>
                            <li><Link to="/4-bhk-flats-in-pune" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">4 BHK Flats &amp; Villas in Pune</Link></li>
                            <li><Link to="/locations-directory" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Pune 67-Locality &amp; Portfolio Atlas</Link></li>
                            <li><Link to="/kolte-patil-projects-pune" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">All 24 Kolte Patil Projects in Pune</Link></li>
                            <li><Link to="/pune-real-estate-infrastructure" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Pune Real Estate Infrastructure &amp; Metro</Link></li>
                            <li><Link to="/row-houses-in-life-republic" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Row Houses</Link></li>
                            <li><Link to="/luxury-villas-near-hinjewadi" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Luxury Villas</Link></li>
                            <li><Link to="/plots-in-hinjewadi" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Plots</Link></li>
                        </ul>
                    </div>

                    {/* Media Center */}
                    <div>
                        <h2 className="text-xl font-bold text-[#202124] border-b border-white/20 pb-2 mb-4 tracking-tight font-medium text-[10px]">Media Center</h2>
                        <ul className="space-y-3">
                            <li><Link to="/media-center" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Latest News &amp; 28 Township Blogs</Link></li>
                            {(localBlogs as any[]).map(post => (
                                <li key={post.slug}>
                                    <Link to={`/media-center/${post.slug}`} className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors text-xs font-medium line-clamp-1">
                                        {post.title}
                                    </Link>
                                </li>
                            ))}
                            {posts.filter(p => !(localBlogs as any[]).some(lb => lb.slug === p.slug)).map(post => (
                                <li key={post.slug}>
                                    <Link to={`/media-center/${post.slug}`} className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors text-xs font-medium line-clamp-1">
                                        {post.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal & Policy */}
                    <div>
                        <h2 className="text-xl font-bold text-[#202124] border-b border-white/20 pb-2 mb-4 tracking-tight font-medium text-[10px]">Legal</h2>
                        <ul className="space-y-3">
                            <li><Link to="/privacy-policy" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Privacy Policy</Link></li>
                            <li><Link to="/terms-of-service" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Terms of Service</Link></li>
                            <li><Link to="/disclaimer" className="text-gray-600 hover:rainbow-text-clip font-bold transition-colors font-medium">Disclaimer</Link></li>
                        </ul>
                    </div>

                    {/* Research Artifacts (26 Spec & Matrix Pages) */}
                    <div className="md:col-span-2 lg:col-span-3">
                        <h2 className="text-xl font-bold text-[#202124] border-b border-gray-200 pb-2 mb-4 mt-8 tracking-tight">
                            Technical Artifacts &amp; Project Dossiers ({RESEARCH_ARTIFACTS.length})
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                            <Link to="/artifacts" className="text-xs text-amber-700 font-bold hover:underline block">
                                All Research Artifacts Hub
                            </Link>
                            {RESEARCH_ARTIFACTS.map((artifact) => (
                                <Link
                                    key={artifact.slug}
                                    to={`/artifacts/${artifact.slug}`}
                                    className="text-xs text-[#5F6368] hover:text-[#202124] transition-colors block truncate font-medium"
                                    title={artifact.title}
                                >
                                    {artifact.shortTitle}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Dedicated FAQ Knowledge Pages (22 Pages) */}
                    <div className="md:col-span-2 lg:col-span-3">
                        <h2 className="text-xl font-bold text-[#202124] border-b border-gray-200 pb-2 mb-4 mt-8 tracking-tight">
                            16-Project &amp; Township FAQ Guides ({FAQ_TOPICS.length})
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                            <Link to="/faqs" className="text-xs text-amber-700 font-bold hover:underline block">
                                Master FAQ Encyclopedia (110+ Q&amp;As)
                            </Link>
                            {FAQ_TOPICS.map((topic) => (
                                <Link
                                    key={topic.slug}
                                    to={`/faqs/${topic.slug}`}
                                    className="text-xs text-[#5F6368] hover:text-[#202124] transition-colors block truncate font-medium"
                                    title={topic.title}
                                >
                                    {topic.shortLabel}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Market Research Reports (14 Studies) */}
                    <div className="md:col-span-2 lg:col-span-3">
                        <h2 className="text-xl font-bold text-[#202124] border-b border-gray-200 pb-2 mb-4 mt-8 tracking-tight">
                            Market Research Reports ({INSIGHTS_DATA.length})
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                            <Link to="/market-reports" className="text-xs text-amber-700 font-bold hover:underline block">
                                All Market Research Reports
                            </Link>
                            {INSIGHTS_DATA.map((rep) => (
                                <Link
                                    key={rep.slug}
                                    to={`/market-reports/${rep.slug}`}
                                    className="text-xs text-[#5F6368] hover:text-[#202124] transition-colors block truncate font-medium"
                                    title={rep.title}
                                >
                                    {rep.title}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Popular Location Searches (SEO Silo) */}
                    <div className="md:col-span-2 lg:col-span-3">
                        <h2 className="text-xl font-bold text-[#202124] border-b border-white/20 pb-2 mb-4 mt-8 tracking-tight font-medium text-[10px]">Popular Location Searches</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {pseoSlugs.map(slug => (
                                <Link 
                                    key={slug} 
                                    to={`/location/${slug}`} 
                                    className="text-xs text-[#5F6368] hover:rainbow-text-clip font-bold transition-colors block truncate font-medium"
                                    title={pseoRegistry[slug].title}
                                >
                                    {pseoRegistry[slug].title.split('|')[0]}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Programmatic Search Corridors (High Intent Ecosystem) */}
                    <div className="md:col-span-2 lg:col-span-3">
                        <h2 className="text-xl font-bold text-[#202124] border-b border-white/20 pb-2 mb-4 mt-8 tracking-tight font-medium text-[10px]">High Intent Search Corridors</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {[
                                { title: 'Life Republic Price List 2026', slug: 'price-2-bhk-flats-in-hinjewadi-kolte-patil-life-republic' },
                                { title: '2 BHK Flats in Universe Hinjewadi', slug: 'price-2-bhk-flats-in-hinjewadi-universe' },
                                { title: '2 BHK Flats in Duet Hinjewadi', slug: 'price-2-bhk-flats-in-hinjewadi-duet' },
                                { title: '2 & 3 BHK Flats in Atmos', slug: 'price-3-bhk-flats-in-hinjewadi-atmos' },
                                { title: '2 & 3 BHK Flats in Aros', slug: 'price-2-bhk-flats-in-hinjewadi-aros' },
                                { title: 'New Launch 2.5 BHK Echoes', slug: 'price-2.5-bhk-flats-in-hinjewadi-echoes' },
                                { title: 'Luxury 3 & 4 BHK Canvas', slug: 'price-4-bhk-flats-in-hinjewadi-canvas' },
                                { title: 'Tech Smart Homes Qrious', slug: 'price-2-bhk-flats-in-hinjewadi-qrious' },
                                { title: 'Luxury Row Houses 24K Espada', slug: 'price-row-houses-in-hinjewadi-24k-espada' },
                                { title: '4 BHK Row Houses Sound of Soul', slug: 'price-row-houses-in-hinjewadi-sound-of-soul' },
                                { title: 'Signature Luxury Villas Hinjewadi', slug: 'price-villas-in-hinjewadi-villas' },
                                { title: 'Bungalow Plots at Nora', slug: 'price-plots-in-hinjewadi-nora' },
                                { title: 'Official Brochure PDF Download', slug: 'brochure-2-bhk-flats-in-hinjewadi-kolte-patil-life-republic' },
                                { title: 'Atmos Brochure Download', slug: 'brochure-3-bhk-flats-in-hinjewadi-atmos' },
                                { title: 'Canvas Luxury Brochure', slug: 'brochure-4-bhk-flats-in-hinjewadi-canvas' },
                                { title: 'Echoes New Launch Brochure', slug: 'brochure-2.5-bhk-flats-in-hinjewadi-echoes' },
                                { title: 'Township Master Floor Plans', slug: 'floor-plans-2-bhk-flats-in-hinjewadi-kolte-patil-life-republic' },
                                { title: 'Atmos 2 & 3 BHK Floor Plans', slug: 'floor-plans-3-bhk-flats-in-hinjewadi-atmos' },
                                { title: 'Aros High Rise Floor Plans', slug: 'floor-plans-2-bhk-flats-in-hinjewadi-aros' },
                                { title: 'MahaRERA Numbers & Approvals', slug: 'rera-number-2-bhk-flats-in-hinjewadi-kolte-patil-life-republic' },
                                { title: 'Atmos MahaRERA Number', slug: 'rera-number-3-bhk-flats-in-hinjewadi-atmos' },
                                { title: 'Canvas MahaRERA Approvals', slug: 'rera-number-4-bhk-flats-in-hinjewadi-canvas' },
                                { title: 'Echoes MahaRERA Details', slug: 'rera-number-2.5-bhk-flats-in-hinjewadi-echoes' },
                                { title: 'Possession Dates & Construction Updates', slug: 'possession-date-2-bhk-flats-in-hinjewadi-kolte-patil-life-republic' },
                                { title: 'Homeowner Reviews & Ratings (4.9★)', slug: 'reviews-2-bhk-flats-in-hinjewadi-kolte-patil-life-republic' },
                                { title: 'Schedule VIP Cab Site Visit', slug: 'site-visit-2-bhk-flats-in-hinjewadi-kolte-patil-life-republic' },
                                { title: 'Sales Office & Experience Centre', slug: 'contact-number-2-bhk-flats-in-hinjewadi-kolte-patil-life-republic' },
                                { title: 'Pune Metro Line 3 Transit Route', slug: 'pune-metro-line-3-connectivity-life-republic' },
                                { title: 'PMRDA Ring Road Connectivity', slug: 'pmrda-ring-road-marunji-life-republic' },
                                { title: 'Crimson Anisha Global School', slug: 'anisha-global-school-life-republic-campus' },
                                { title: '3.5-Acre Central Urban Park', slug: '3.5-acre-urban-park-botanical-gardens' },
                                { title: 'Life Republic vs Megapolis', slug: 'life-republic-vs-megapolis-hinjewadi' },
                                { title: 'Life Republic vs Godrej Woodsville', slug: 'life-republic-vs-godrej-woodsville-hinjewadi' },
                                { title: 'Life Republic vs VTP Bellissimo', slug: 'life-republic-vs-vtp-bellissimo-hinjewadi' },
                                { title: 'Life Republic vs Shapoorji Joyville', slug: 'life-republic-vs-shapoorji-joyville-hinjewadi' },
                                { title: 'Life Republic vs Lodha Panache', slug: 'life-republic-vs-lodha-panache-hinjewadi' }
                            ].map(item => (
                                <Link
                                    key={item.slug}
                                    to={`/search/${item.slug}`}
                                    className="text-xs text-[#5F6368] hover:rainbow-text-clip font-bold transition-colors block truncate font-medium"
                                    title={item.title}
                                >
                                    {item.title}
                                </Link>
                            ))}
                        </div>
                    </div>

                </div>

                <div className="mt-12">
                    <EcosystemDirectory
                        theme="light"
                        heading="Complete Township Sector Comparison Table"
                        subheading="Direct cluster-by-cluster reference covering configurations, pricing benchmarks, possession schedules, and MahaRERA IDs across Life Republic."
                    />
                </div>
            </div>
        </div>
    );
};

export default HTMLSitemap;
