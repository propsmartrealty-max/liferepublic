import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import QRCode from 'react-qr-code';
import { CLUSTERS } from '../lib/clusters';
import { projectsRegistry } from '../data/projects';
import { ID_TO_SLUG, getProjectSlug } from '../data/slug-registry';
import { SEO } from '../components/seo/SEO';
import { ProjectDeepDiveContent } from '../components/seo/ProjectDeepDiveContent';
import { CostSheetClusterMatcher } from '../components/tools/CostSheetClusterMatcher';
import { getShortlistedClusters, toggleShortlistedCluster } from '../utils/buyer-session';
import { getMobileHeroPath } from '../lib/mobile-hero';
import { ALL_ECOSYSTEM_PROJECTS } from '../data/ecosystem-content';
import { RERA_REGISTRY } from '../data/rera';
import { generateClusterProductSchema, generateFAQSchema } from '../utils/schemaGenerator';
import { buildProjectImageAlt, buildAmenityImageAlt } from '../lib/image-seo';
import { formatSerpTitle } from '../data/editorial-eeat';
import { CheckCircle, Download, Calendar, Layers, ShieldCheck, ChevronLeft, ChevronRight, X, ZoomIn, Bookmark, BookmarkCheck } from 'lucide-react';

// ─── Lightbox ────────────────────────────────────────────────────────────────
const Lightbox: React.FC<{ images: string[]; alts?: string[]; startIndex: number; projectName?: string; onClose: () => void }> = ({
    images, alts, startIndex, projectName = 'Kolte Patil Life Republic', onClose,
}) => {
    const [idx, setIdx] = useState(startIndex);

    const prev = useCallback(() => setIdx((i) => (i - 1 + images.length) % images.length), [images.length]);
    const next = useCallback(() => setIdx((i) => (i + 1) % images.length), [images.length]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft') prev();
            if (e.key === 'ArrowRight') next();
        };
        window.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [onClose, prev, next]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.95)' }}
            onClick={onClose}
        >
            {/* Close */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
                aria-label="Close"
            >
                <X size={20} />
            </button>

            {/* Counter */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 text-white/40 text-sm tracking-widest">
                {idx + 1} / {images.length}
            </div>

            {/* Main image */}
            <motion.img
                key={idx}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                src={images[idx]}
                alt={alts?.[idx] || buildProjectImageAlt({ name: projectName }, 'gallery', { index: idx, src: images[idx] })}
                onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/projects/1747221568duet_banner.jpg';
                }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[85vh] max-w-[88vw] object-contain rounded-2xl shadow-2xl bg-black/40 p-2"
            />

            {/* Prev / Next */}
            {images.length > 1 && (
                <>
                    <button
                        onClick={(e) => { e.stopPropagation(); prev(); }}
                        className="absolute left-3 sm:left-6 w-12 h-12 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
                        aria-label="Previous"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); next(); }}
                        className="absolute right-3 sm:right-6 w-12 h-12 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
                        aria-label="Next"
                    >
                        <ChevronRight size={24} />
                    </button>
                </>
            )}

            {/* Dot indicators */}
            {images.length > 1 && (
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
                    {images.map((_, i) => (
                        <button
                            key={i}
                            onClick={(e) => { e.stopPropagation(); setIdx(i); }}
                            className="w-1.5 h-1.5 rounded-full transition-all duration-200"
                            style={{
                                background: i === idx ? '#fff' : 'rgba(255,255,255,0.3)',
                                transform: i === idx ? 'scale(1.5)' : 'none',
                            }}
                            aria-label={`Image ${i + 1}`}
                        />
                    ))}
                </div>
            )}
        </motion.div>
    );
};

// ─── Section heading helper ──────────────────────────────────────────────────
const SectionHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="flex items-center gap-4 mb-10">
        <div className="w-12 h-[1px] bg-rainbow shrink-0" />
        <h2 className="text-3xl sm:text-4xl font-sans font-bold">{children}</h2>
    </div>
);

const resolveProject = (paramId: string) => {
    if (!paramId) return CLUSTERS[0];
    const clean = paramId
        .replace(/^kolte-patil-life-republic-/, '')
        .replace(/-(premium|modern|luxury|ultra-luxury|smart|new-launch|efficient|signature).*$/, '')
        .replace(/-hinjewadi.*$/, '');

    let found: any = 
        CLUSTERS.find((c) => c.slug?.toLowerCase() === paramId || c.id?.toLowerCase() === paramId) ||
        CLUSTERS.find((c) => ID_TO_SLUG[c.id]?.toLowerCase() === paramId) ||
        CLUSTERS.find((c) => c.id?.toLowerCase() === clean || c.slug?.toLowerCase() === `kolte-patil-life-republic-${clean}`) ||
        CLUSTERS.find((c) => clean.length > 2 && (paramId.includes(c.id?.toLowerCase()) || c.id?.toLowerCase().includes(clean)));

    if (!found) {
        const regProj = projectsRegistry.find((p) => 
            p.id?.toLowerCase() === paramId || 
            (clean.length > 2 && p.id?.toLowerCase().includes(clean)) ||
            (p.title && clean.length > 2 && p.title.toLowerCase().includes(clean))
        );
        if (regProj) {
            const featureRera = regProj.features?.find((f: string) => /maharera|rera/i.test(f))?.replace(/^.*?(P[RM]\d+|P\d+)/i, '$1');
            const registryRera = RERA_REGISTRY.find(r => r.title.toLowerCase().includes((regProj.title?.split('|')[0] || '').toLowerCase().replace(/kolte patil life republic\s*/i, '').trim().split(' ')[0]))?.rera;
            const resolvedRera = (regProj as any).rera || (featureRera && /^[A-Z0-9]+$/i.test(featureRera) ? featureRera : '') || registryRera || 'P52100022278';
            found = {
                id: regProj.id,
                name: regProj.title?.split('|')[0]?.trim().replace(/^Kolte Patil Life Republic\s*/i, '') || regProj.title,
                slug: regProj.id,
                sector: regProj.location || 'Life Republic Township',
                status: 'Available',
                category: regProj.category,
                description: regProj.description || regProj.overview,
                price: regProj.price,
                rera: resolvedRera,
                image: regProj.image,
                masterLayout: regProj.masterLayout || regProj.image,
                configurations: regProj.floorPlans?.map(fp => ({
                    type: fp.type,
                    size: fp.size,
                    price: regProj.price,
                    image: fp.image
                })) || [{ type: regProj.category || 'Luxury Residence', size: 'Spacious', price: regProj.price }],
                gallery: (regProj.gallery && regProj.gallery.length > 0) ? regProj.gallery : [regProj.image, ...(regProj.floorPlans?.map(fp => fp.image).filter(Boolean) || [])],
                amenitiesList: regProj.amenities?.map(a => ({ name: a, icon: '' })) || [],
                floorPlans: regProj.floorPlans?.map(fp => fp.image).filter(Boolean) || []
            };
        }
    }

    return found || CLUSTERS[0];
};

// ─── Main Component ──────────────────────────────────────────────────────────
const ProjectDetails: React.FC = () => {
    const params = useParams<{ slug?: string; id?: string }>();
    const paramId = (params.id || params.slug || '').toLowerCase();
    const project = resolveProject(paramId);
    const [lightboxImages, setLightboxImages] = useState<string[]>([]);
    const [lightboxAlts, setLightboxAlts] = useState<string[]>([]);
    const [lightboxStart, setLightboxStart] = useState(0);
    const [activeTab, setActiveTab] = useState('pricing');
    const [shortlistedIds, setShortlistedIds] = useState<string[]>(() => getShortlistedClusters());
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
        if (!paramId) {
            navigate('/projects', { replace: true });
        }
    }, [paramId, navigate]);

    const openLightbox = (images: string[], start = 0, alts: string[] = []) => {
        setLightboxImages(images);
        setLightboxAlts(alts);
        setLightboxStart(start);
    };

    if (!project) return null;

    const reraVerificationUrl = 'https://maharera.maharashtra.gov.in/';

    const commonAmenities = [
        'Clubhouse & Lounge', 'Infinity Swimming Pool', 'State-of-the-art Gym',
        'Jogging & Cycling Tracks', 'Kids Play Area', 'Multi-purpose Hall',
        'Landscaped Gardens', '24/7 Security',
    ];

    // Build gallery array
    const allImages: string[] = [
        project.image,
        ...(project.gallery ?? []),
    ].filter(Boolean);

    const tabs = [
        { key: 'pricing', label: 'Configurations' },
        ...(project.floorPlans?.length ? [{ key: 'floor-plans', label: `Floor Plans (${project.floorPlans.length})` }] : []),
        ...(project.gallery?.length ? [{ key: 'gallery', label: 'Gallery' }] : []),
        { key: 'amenities', label: 'Amenities' },
        { key: 'master-plan', label: 'Master Layout' },
    ];

    const canonicalSlug = getProjectSlug(project.id, project.slug) || project.slug;
    const clusterSchema = generateClusterProductSchema(project);
    const clusterProfile = ALL_ECOSYSTEM_PROJECTS.find(
        (p) => p.slug === canonicalSlug || p.id === project.id || canonicalSlug.includes(p.id)
    );
    const isShortlisted = shortlistedIds.includes(clusterProfile?.name || project.name);
    const rawPriceText = String(project.configurations?.[0]?.price || project.price || '');
    const crMatch = rawPriceText.match(/([\d.]+)\s*Cr/i);
    const lakhMatch = rawPriceText.match(/([\d.]+)\s*(?:L|Lakhs?)/i);
    const initialBudgetLakhs = crMatch
        ? Math.min(Math.max(Math.round(Number(crMatch[1]) * 100), 75), 360)
        : lakhMatch
          ? Math.min(Math.max(Math.round(Number(lakhMatch[1])), 75), 360)
          : undefined;
    const defaultMatcherConfig: 'all' | '2bhk' | '3bhk' | '4bhk' | 'row-house' | 'plot' =
        clusterProfile?.tags.includes('plot')
            ? 'plot'
            : clusterProfile?.tags.includes('row-house') || clusterProfile?.tags.includes('villa')
              ? 'row-house'
              : clusterProfile?.tags.includes('4bhk')
                ? '4bhk'
                : clusterProfile?.tags.includes('3bhk')
                  ? '3bhk'
                  : '2bhk';
    const projectSchemas: Record<string, unknown>[] = [
        ...(clusterSchema ? [clusterSchema as Record<string, unknown>] : []),
        ...(clusterProfile?.faqs?.length ? [generateFAQSchema(clusterProfile.faqs)] : []),
    ];

    const rawName = project.name || project.title?.split('|')[0]?.trim() || 'Residences';
    const cleanName = rawName.toLowerCase().includes('kolte patil') ? rawName : `Kolte Patil ${rawName}`;
    const cleanPrice = project.price ? project.price.replace(/\*|onwards/gi, '').trim() : '';
    const candidateTitle = cleanPrice && !cleanPrice.includes('Sold Out')
        ? `${cleanName} Life Republic @ ${cleanPrice}`
        : `${cleanName} Life Republic Hinjewadi`;
    const clusterTitle = formatSerpTitle(candidateTitle, ' | Pune');

    const clusterDesc = `Official Portal: ${cleanName} at Kolte Patil Life Republic Hinjewadi Pune. ${project.configurations?.map((c: any) => c.type).join(', ') || project.category} starting ${project.price}. MahaRERA: ${project.rera}. Verified Floor Plans, Brochure & Pricing.`;

    return (
        <div className="bg-[#050505] min-h-screen text-white">
            <SEO
                title={clusterTitle}
                description={clusterDesc}
                canonical={`/projects/${canonicalSlug}`}
                schema={projectSchemas}
                image={project.image}
                imageAlt={buildProjectImageAlt(project, 'hero')}
            />

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxImages.length > 0 && (
                    <Lightbox
                        images={lightboxImages}
                        alts={lightboxAlts}
                        startIndex={lightboxStart}
                        projectName={cleanName}
                        onClose={() => {
                            setLightboxImages([]);
                            setLightboxAlts([]);
                        }}
                    />
                )}
            </AnimatePresence>

            {/* ── Cinematic Hero ─────────────────────────────────────── */}
            <div className="relative h-[80vh] w-full bg-black overflow-hidden">
                <picture className="block w-full h-full">
                    {getMobileHeroPath(project.image) && (
                        <source media="(max-width: 640px)" srcSet={getMobileHeroPath(project.image)} type="image/webp" />
                    )}
                    <img
                        src={project.image}
                        alt={buildProjectImageAlt(project, 'hero')}
                        width={1795}
                        height={930}
                        loading="eager"
                        decoding="sync"
                        fetchPriority="high"
                        className="w-full h-full object-cover opacity-60"
                    />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />

                {/* Gallery thumbnails (hidden on narrow mobile to avoid bandwidth contention with LCP hero) */}
                {allImages.length > 1 && (
                    <div className="hidden md:flex absolute top-24 right-4 flex-col gap-2">
                        {allImages.slice(1, 4).map((img, i) => (
                            <button
                                key={i}
                                onClick={() =>
                                    openLightbox(
                                        allImages,
                                        i + 1,
                                        allImages.map((src, idx) => buildProjectImageAlt(project, 'thumbnail', { index: idx, src }))
                                    )
                                }
                                aria-label={`Open ${project.name} perspective view ${i + 2}`}
                                className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-white/20 hover:border-white/50 transition-all hover:scale-105 cursor-interactive"
                            >
                                <img
                                    src={img}
                                    alt={buildProjectImageAlt(project, 'thumbnail', { index: i + 1, src: img })}
                                    className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity"
                                    loading="lazy"
                                    decoding="async"
                                    fetchPriority="low"
                                />
                            </button>
                        ))}
                        {allImages.length > 4 && (
                            <button
                                onClick={() =>
                                    openLightbox(
                                        allImages,
                                        4,
                                        allImages.map((src, idx) => buildProjectImageAlt(project, 'thumbnail', { index: idx, src }))
                                    )
                                }
                                aria-label={`View all ${allImages.length} ${project.name} gallery photos`}
                                className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center text-white text-xs font-bold border border-white/20 hover:border-white/50 transition-all cursor-interactive"
                                style={{ background: 'rgba(5,5,5,0.7)' }}
                            >
                                +{allImages.length - 4}
                            </button>
                        )}
                    </div>
                )}

                <div className="absolute bottom-0 left-0 w-full pb-16">
                    <div className="container mx-auto px-4 lg:px-8">
                        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                            <div className="max-w-3xl">
                                {/* Breadcrumb */}
                                <Link
                                    to="/projects"
                                    className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors mb-4 uppercase tracking-widest cursor-interactive"
                                >
                                    <ChevronLeft size={14} /> All Projects
                                </Link>

                                <div
                                    className="flex flex-wrap items-center gap-2 mb-6"
                                >
                                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/20 backdrop-blur-md">
                                        <ShieldCheck size={14} className="rainbow-text-clip font-bold" />
                                        <span className="text-xs font-bold tracking-widest uppercase">MahaRERA: {project.rera}</span>
                                    </div>
                                    {project.sector && (
                                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full border border-white/20 backdrop-blur-md">
                                            <span className="text-xs font-bold tracking-widest uppercase text-white/90">{project.sector}</span>
                                        </div>
                                    )}
                                    {project.status?.includes('Sold Out') && (
                                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-500/20 text-red-400 border border-red-500/30 rounded-full backdrop-blur-md">
                                            <span className="text-xs font-bold tracking-widest uppercase">Sold Out Cluster</span>
                                        </div>
                                    )}
                                    {project.possession && (
                                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full border border-white/20 backdrop-blur-md">
                                            <Calendar size={13} className="text-white/60" />
                                            <span className="text-xs font-bold tracking-widest uppercase text-amber-300">Possession: {project.possession}</span>
                                        </div>
                                    )}
                                </div>

                                <h1
                                    className="text-4xl sm:text-5xl md:text-6xl font-sans font-bold text-white mb-6 tracking-tight leading-tight"
                                >
                                    {cleanName} <span className="block text-xl sm:text-2xl font-medium text-[#E5C07B] mt-2">Kolte Patil Life Republic, Hinjewadi Pune</span>
                                </h1>

                                <p
                                    className="text-xl md:text-2xl text-white/70 max-w-2xl font-light"
                                >
                                    {project.description}
                                </p>
                            </div>

                            <div
                                className="flex flex-col gap-4 min-w-[300px]"
                            >
                                <div className="p-6 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md">
                                    <p className="text-sm text-white/50 uppercase tracking-widest mb-1">Starting Price</p>
                                    <p className="text-4xl font-bold rainbow-text-clip">{project.configurations?.[0]?.price || project.price || 'Price on Request'}</p>
                                </div>
                                <button
                                    onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: project.name, type: 'Download Brochure' } }))}
                                    className="w-full py-5 bg-white text-black hover:bg-rainbow-hover rounded-full font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-2 group cursor-interactive"
                                >
                                    <Download size={18} className="group-hover:animate-bounce" />
                                    Download Brochure
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShortlistedIds(toggleShortlistedCluster(clusterProfile?.name || project.name))}
                                    className={`w-full py-3.5 rounded-full font-bold uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2 border ${
                                        isShortlisted
                                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                            : 'bg-white/5 text-white border-white/15 hover:bg-white/10'
                                    }`}
                                >
                                    {isShortlisted ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
                                    <span>{isShortlisted ? 'Shortlisted for AI Compare' : 'Shortlist to Compare'}</span>
                                </button>

                                {/* View all photos */}
                                {allImages.length > 1 && (
                                    <button
                                        onClick={() => openLightbox(allImages, 0)}
                                        className="w-full py-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full font-bold uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2 cursor-interactive"
                                    >
                                        <ZoomIn size={16} />
                                        View All Photos ({allImages.length})
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Sticky Tab Navigation ─────────────────────────────── */}
            <div
                className="sticky top-[3px] z-50"
                style={{
                    background: 'rgba(5,5,5,0.92)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                }}
            >
                <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between gap-3 h-14">
                    {/* Tabs */}
                    <nav
                        className="flex items-center gap-0.5 overflow-x-auto"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        aria-label="Project sections"
                    >
                        {tabs.map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => {
                                    setActiveTab(tab.key);
                                    document.getElementById(tab.key)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }}
                                className="px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all duration-200 cursor-interactive"
                                style={{
                                    color: activeTab === tab.key ? '#fff' : 'rgba(255,255,255,0.4)',
                                    background: activeTab === tab.key ? 'rgba(255,255,255,0.10)' : 'transparent',
                                }}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </nav>

                    {/* Sticky enquire */}
                    <button
                        onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: project.name } }))}
                        className="shrink-0 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all active:scale-95 cursor-interactive"
                        style={{
                            background: '#fff',
                            color: '#050505',
                        }}
                    >
                        Enquire
                    </button>
                </div>
            </div>

            {/* ── Main Content ───────────────────────────────────────── */}
            <div className="container mx-auto px-4 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Left column */}
                    <div className="lg:col-span-8 space-y-24">

                        {/* Configurations & Pricing */}
                        <section id="pricing">
                            <SectionHeading>Configurations & Pricing</SectionHeading>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {project.configurations?.map((config: any, i: number) => (
                                    <div
                                        key={i}
                                        className="group relative bg-[#0A0A0A] border border-white/5 hover:border-white/20 p-8 rounded-3xl transition-all hover:-translate-y-1"
                                    >
                                        <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                                <Layers size={18} />
                                            </div>
                                        </div>
                                        <h3 className="text-3xl font-bold mb-2">{config.type}</h3>
                                        <p className="text-white/50 text-lg mb-8 font-light">
                                            Carpet Area: <span className="text-white font-medium">{config.size}</span>
                                        </p>
                                        <div className="text-4xl font-bold text-white mb-8">{config.price}</div>
                                        <div className="flex gap-4">
                                            <button
                                                onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: project.name, type: `${config.type} Floor Plan` } }))}
                                                className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-sm font-bold uppercase tracking-widest transition-colors cursor-interactive"
                                            >
                                                Floor Plan
                                            </button>
                                            <button
                                                onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: project.name, type: `${config.type} Cost Sheet` } }))}
                                                className="flex-1 py-4 bg-white text-black hover:bg-rainbow-hover rounded-2xl text-sm font-bold uppercase tracking-widest transition-colors cursor-interactive"
                                            >
                                                Cost Sheet
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Semantic Position 0 Featured Snippet Table */}
                            <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-[#07080b]">
                                <table className="w-full text-left border-collapse text-xs md:text-sm">
                                    <thead>
                                        <tr className="border-b border-white/10 bg-white/5 text-amber-400 font-bold tracking-wider uppercase text-[11px]">
                                            <th className="p-4">Typology</th>
                                            <th className="p-4">Carpet Area</th>
                                            <th className="p-4">Indicative Base Price</th>
                                            <th className="p-4">Govt. Taxes (SD + Reg + GST)</th>
                                            <th className="p-4">All-Inclusive Estimate*</th>
                                            <th className="p-4 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5 text-gray-300">
                                        {project.configurations?.filter((c: any) => !c.type?.includes('1 BHK') && !c.type?.includes('1BHK')).map((config: any, idx: number) => (
                                            <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                                                <td className="p-4 font-bold text-white">{config.type}</td>
                                                <td className="p-4">{config.size}</td>
                                                <td className="p-4 font-semibold text-amber-400">{config.price}</td>
                                                <td className="p-4 text-gray-400">~12% (Stamp Duty 7% + GST 5%)</td>
                                                <td className="p-4 font-bold text-emerald-400">Request Cost Sheet</td>
                                                <td className="p-4 text-right">
                                                    <button
                                                        onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: project.name, type: `${config.type} Detailed Cost Sheet` } }))}
                                                        className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-bold transition-all"
                                                    >
                                                        Get Breakup
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <div className="p-3 bg-white/[0.02] border-t border-white/5 text-[11px] text-gray-500 flex flex-col sm:flex-row justify-between gap-2">
                                    <span>*Prices indicative. Stamp duty (7%), registration, and statutory charges applicable at actuals. Minimum unit pricing starts at ₹78 Lakhs*.</span>
                                    <span>MahaRERA: <strong className="text-gray-400 font-mono">{project.rera}</strong></span>
                                </div>
                            </div>
                        </section>

                        {/* Floor Plans Gallery — clickable lightbox */}
                        {project.floorPlans?.length > 0 && (
                            <section id="floor-plans">
                                <SectionHeading>Master & Floor Plans</SectionHeading>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                                    {project.floorPlans.map((plan: string, i: number) => (
                                        <div
                                            key={i}
                                            className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 bg-[#0d0f12] p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xl hover:shadow-2xl hover:shadow-rainbow/10"
                                        >
                                            {/* Plan Header */}
                                            <div className="flex items-center justify-between mb-3">
                                                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/80 bg-white/10 px-3 py-1 rounded-full">
                                                    <Layers size={13} className="text-white/60" /> Layout Plan 0{i + 1}
                                                </span>
                                                <span className="text-[10px] uppercase font-bold tracking-widest text-white/40">
                                                    MahaRERA Approved
                                                </span>
                                            </div>

                                            {/* Architectural Blueprint Canvas */}
                                            <div 
                                                onClick={() =>
                                                    openLightbox(
                                                        project.floorPlans,
                                                        i,
                                                        project.floorPlans.map((pSrc: string, pIdx: number) =>
                                                            buildProjectImageAlt(project, 'floorPlan', { index: pIdx, src: pSrc })
                                                        )
                                                    )
                                                }
                                                className="bg-white rounded-xl p-4 flex items-center justify-center min-h-[240px] max-h-[260px] overflow-hidden relative cursor-pointer group/img transition-all"
                                            >
                                                <img
                                                    src={plan}
                                                    alt={buildProjectImageAlt(project, 'floorPlan', { index: i, src: plan })}
                                                    className="w-full h-full object-contain transition-transform duration-500 group-hover/img:scale-105"
                                                    loading="lazy"
                                                    onError={(e) => {
                                                        (e.target as HTMLImageElement).src = '/images/projects/1747221568duet_banner.jpg';
                                                    }}
                                                />
                                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-all duration-300 rounded-xl bg-black/40">
                                                    <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full bg-white text-black shadow-lg">
                                                        <ZoomIn size={14} /> View High-Res
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Quick Actions */}
                                            <div className="mt-4 pt-3 border-t border-white/5 flex gap-2">
                                                <button
                                                    onClick={() =>
                                                        openLightbox(
                                                            project.floorPlans,
                                                            i,
                                                            project.floorPlans.map((pSrc: string, pIdx: number) =>
                                                                buildProjectImageAlt(project, 'floorPlan', { index: pIdx, src: pSrc })
                                                            )
                                                        )
                                                    }
                                                    className="flex-1 py-2.5 px-3 bg-white/5 hover:bg-white/10 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-colors text-center"
                                                >
                                                    Enlarge Plan
                                                </button>
                                                <button
                                                    onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: project.name, type: `Plan 0${i + 1} Inquiry` } }))}
                                                    className="flex-1 py-2.5 px-3 bg-white text-black hover:bg-rainbow-hover rounded-xl text-[11px] font-bold uppercase tracking-wider transition-colors text-center"
                                                >
                                                    Enquire Plan
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Customization assistance banner */}
                                <div className="mt-6 p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                                    <div className="space-y-1 text-center md:text-left">
                                        <p className="text-sm font-bold text-white uppercase tracking-wider">Need Custom Room Dimensions & 3D Walkthrough?</p>
                                        <p className="text-xs text-white/50">Our township planning architects provide customized Vaastu guidance and AutoCAD floor sheets.</p>
                                    </div>
                                    <button
                                        onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: project.name, type: 'Architectural Blueprint Request' } }))}
                                        className="shrink-0 px-6 py-3 bg-rainbow text-white rounded-full text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all cursor-interactive"
                                    >
                                        Request Complete Blueprint
                                    </button>
                                </div>
                            </section>
                        )}

                        {/* Project Gallery — masonry + lightbox */}
                        {project.gallery?.length > 0 && (
                            <section id="gallery">
                                <SectionHeading>Project Gallery</SectionHeading>
                                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                                    {project.gallery.map((img: string, i: number) => (
                                        <button
                                            key={i}
                                            onClick={() =>
                                                openLightbox(
                                                    project.gallery,
                                                    i,
                                                    project.gallery.map((gSrc: string, gIdx: number) =>
                                                        buildProjectImageAlt(project, 'gallery', { index: gIdx, src: gSrc })
                                                    )
                                                )
                                            }
                                            className="break-inside-avoid rounded-2xl overflow-hidden border border-white/10 relative group cursor-interactive block w-full text-left"
                                            aria-label={`View ${project.name} gallery photo ${i + 1}`}
                                        >
                                            <img
                                                src={img}
                                                alt={buildProjectImageAlt(project, 'gallery', { index: i, src: img })}
                                                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                                                loading="lazy"
                                                onError={(e) => {
                                                    (e.target as HTMLImageElement).src = '/images/projects/1747221568duet_banner.jpg';
                                                }}
                                            />
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                                                style={{ background: 'rgba(0,0,0,0.45)' }}>
                                                <ZoomIn size={28} className="text-white" />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Amenities */}
                        <section id="amenities">
                            <SectionHeading>World-Class Amenities</SectionHeading>
                            {project.amenitiesList?.length > 0 && project.amenitiesList.some((a: any) => Boolean(a?.icon)) ? (
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                                    {project.amenitiesList.map((amenity: any, i: number) => (
                                        <div
                                            key={i}
                                            className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:bg-white/10 transition-colors"
                                        >
                                            {amenity.icon ? (
                                                <img
                                                    src={amenity.icon}
                                                    alt={buildAmenityImageAlt(amenity.name, undefined, amenity.icon)}
                                                    className="w-20 h-20 object-cover rounded-xl mix-blend-lighten opacity-90"
                                                    loading="lazy"
                                                />
                                            ) : (
                                                <CheckCircle size={28} className="text-[#E5C07B]" />
                                            )}
                                            <span className="text-xs font-bold text-white/80 text-center uppercase tracking-widest">{amenity.name}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                    {(project.amenitiesList?.length > 0 ? project.amenitiesList.map((a: any) => a.name) : commonAmenities).map((amenity: string, i: number) => (
                                        <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
                                            <CheckCircle size={20} className="text-[#E5C07B] shrink-0" />
                                            <span className="text-sm font-bold text-white/85">{amenity}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>

                        {/* Master Layout — clickable lightbox */}
                        {project.masterLayout && (
                            <section id="master-plan">
                                <SectionHeading>Master Layout</SectionHeading>
                                <div className="rounded-3xl overflow-hidden border border-white/10 bg-[#0d0f12] p-4 group shadow-2xl">
                                    <button
                                        onClick={() =>
                                            openLightbox(
                                                [project.masterLayout],
                                                0,
                                                [buildProjectImageAlt(project, 'masterLayout', { src: project.masterLayout })]
                                            )
                                        }
                                        className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-black/60 cursor-interactive block"
                                        aria-label={`View ${project.name} master layout full size`}
                                    >
                                        <img
                                            src={project.masterLayout}
                                            alt={buildProjectImageAlt(project, 'masterLayout', { src: project.masterLayout })}
                                            loading="lazy"
                                            className="w-full h-full object-contain p-2 opacity-90 group-hover:opacity-100 group-hover:scale-102 transition-all duration-700"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = '/images/projects/1747221568duet_banner.jpg';
                                            }}
                                        />
                                        <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 gap-4 bg-black/60 backdrop-blur-xs">
                                            <span className="text-xl font-bold tracking-widest uppercase text-white drop-shadow-md">Unlock High-Res Master Plan</span>
                                            <span className="px-8 py-3.5 bg-rainbow rounded-full font-bold uppercase tracking-widest text-xs text-white shadow-xl">
                                                View Fullscreen Layout
                                            </span>
                                        </div>
                                    </button>
                                    <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 px-2">
                                        <p className="text-xs text-white/50 tracking-wider">
                                            Official 390-Acre Township Master Plan • MahaRERA Compliant Master Blueprint
                                        </p>
                                        <button
                                            onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: project.name, type: 'Master Layout Download' } }))}
                                            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5"
                                        >
                                            <Download size={13} /> Download Master PDF
                                        </button>
                                    </div>
                                </div>
                            </section>
                        )}

                    </div>

                    {/* Right column: sticky sidebar */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-32 space-y-8">

                            {/* MahaRERA Card */}
                            <div className="bg-[#0A0A0A] border border-white/10 p-8 rounded-3xl relative overflow-hidden group hover:border-white/30 transition-colors">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-rainbow/20 transition-colors" />
                                <h3 className="text-sm font-bold tracking-widest uppercase text-white/50 mb-8 flex items-center gap-2">
                                    <ShieldCheck size={16} /> Official MahaRERA
                                </h3>
                                <div className="flex justify-center mb-8 bg-white p-6 rounded-2xl">
                                    <QRCode
                                        value={reraVerificationUrl}
                                        size={200}
                                        level="H"
                                        bgColor="#FFFFFF"
                                        fgColor="#000000"
                                    />
                                </div>
                                <div className="text-center mb-8">
                                    <p className="text-white/50 text-sm mb-2 uppercase tracking-widest">Registration ID</p>
                                    <p className="text-2xl font-mono font-bold tracking-wider">{project.rera}</p>
                                </div>
                                <button
                                    onClick={() => window.open(reraVerificationUrl, '_blank')}
                                    className="w-full py-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full text-sm font-bold uppercase tracking-widest transition-colors cursor-interactive"
                                >
                                    Verify on MahaRERA
                                </button>
                            </div>

                            {/* Site Visit Card */}
                            <div className="bg-gradient-to-br from-[#111] to-[#050505] p-[1px] rounded-3xl overflow-hidden bg-rainbow">
                                <div className="bg-[#050505] p-8 rounded-[23px] h-full">
                                    <h3 className="text-2xl font-bold mb-4">Experience {project.name}</h3>
                                    <p className="text-white/60 mb-8 font-light leading-relaxed">
                                        Schedule a personalized guided tour with our township experts. Free pickup and drop facility available across Pune.
                                    </p>
                                    <button
                                        onClick={() => window.dispatchEvent(new CustomEvent('open-enquiry-modal', { detail: { project: project.name, type: 'Site Visit' } }))}
                                        className="w-full py-5 bg-white text-black hover:bg-rainbow-hover rounded-full font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-2 cursor-interactive"
                                    >
                                        <Calendar size={18} />
                                        Book Site Visit
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 pb-12">
                <CostSheetClusterMatcher
                    defaultConfig={defaultMatcherConfig}
                    initialBudgetLakhs={initialBudgetLakhs}
                    currentClusterId={clusterProfile?.id}
                    theme="dark"
                />
            </div>

            <ProjectDeepDiveContent
                projectId={project.id}
                projectName={cleanName}
                rera={project.rera}
                sector={project.sector}
                canonicalSlug={canonicalSlug}
            />
        </div>
    );
};

export default ProjectDetails;
