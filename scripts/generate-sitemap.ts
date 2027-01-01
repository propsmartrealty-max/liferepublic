import fs from 'fs';
import path from 'path';
import { ID_TO_SLUG } from '../src/data/slug-registry';
import { projectsRegistry } from '../src/data/projects';
import { generateLongTailKeywords } from '../src/data/seo-clusters';
import { INSIGHTS_DATA } from '../src/data/market-reports';
import { RESEARCH_ARTIFACTS } from '../src/data/artifacts';
import { FAQ_TOPICS } from '../src/data/faq-encyclopedia';
import { pseoRegistry } from '../src/data/pseo-registry';

const DOMAIN = 'https://life-republic.in';
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

// Load sectors data & local blogs
const sectorsData = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'src/data/sectors.json'), 'utf-8'));
const localBlogsData = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'src/data/blogs.json'), 'utf-8'));

const staticRoutes = [
    '/',
    '/projects',
    '/amenities',
    '/contact',
    '/life-republic-sales-office-hinjewadi',
    '/about',
    '/privacy-policy',
    '/terms-of-service',
    '/disclaimer',
    '/editorial-policy',
    '/location',
    '/nri-corner',
    '/nri-investment-guide',
    '/it-professionals-hinjewadi',
    '/testimonials',
    '/media-center',
    '/township-intelligence',
    '/connectivity',
    '/lifestyle',
    '/sustainability',
    '/community-hub',
    '/market-reports',
    '/locations-directory',
    '/kolte-patil-projects-pune',
    '/pune-real-estate-infrastructure',
    '/insights',
    '/artifacts',
    '/faqs',
    '/search',
    '/sitemap',
    '/township-guide',
    // BHK & Property Type Landing Pages
    '/2-bhk-flats-in-hinjewadi',
    '/3-bhk-flats-in-hinjewadi',
    '/4-bhk-flats-in-hinjewadi',
    '/2-bhk-flats-in-pune',
    '/3-bhk-flats-in-pune',
    '/4-bhk-flats-in-pune',
    '/row-houses-in-life-republic',
    '/luxury-villas-near-hinjewadi',
    '/plots-in-hinjewadi',
    // Core Location Landing Pages
    '/location/flats-near-hinjewadi',
    '/location/flats-near-tathawade',
    '/location/flats-near-punawale',
    '/location/flats-near-wakad',
    '/location/flats-near-marunji',
    '/location/flats-near-marunji-road',
    '/location/ready-possession-flats-hinjewadi',
    // Keyword Dominance Landing Pages
    '/location/affordable-flats-in-hinjewadi',
    '/location/luxury-apartments-hinjewadi',
    '/location/new-launch-projects-hinjewadi',
    '/location/under-construction-flats-hinjewadi',
    '/location/flats-near-rajiv-gandhi-infotech-park',
    '/location/flats-near-mann-hinjewadi',
    '/location/flats-near-maan-hinjewadi',
    '/location/property-in-hinjewadi-phase-3',
    '/location/flats-near-wakad-hinjewadi-road',
    '/location/kolte-patil-life-republic-price',
    '/location/kolte-patil-life-republic-reviews',
    '/location/kolte-patil-life-republic-master-plan',
    '/location/flats-in-hinjewadi-under-60-lakhs',
    '/location/flats-in-hinjewadi-under-80-lakhs',
    '/location/flats-in-hinjewadi-under-1-crore',
    '/location/township-in-hinjewadi-pune',
    '/location/rera-approved-flats-hinjewadi',
    '/location/flats-near-pimpri-chinchwad',
    '/location/flats-near-baner-pune',
    '/location/flats-near-balewadi-pune',
    '/location/investment-property-hinjewadi-pune',
    '/location/nri-property-investment-pune',
    '/location/smart-homes-hinjewadi-pune',
    '/location/row-houses-hinjewadi-pune',
    '/location/penthouse-in-hinjewadi',
    '/location/flats-near-mumbai-pune-expressway',
    '/location/flats-near-hinjewadi-metro-station',
    '/location/gated-community-hinjewadi-pune',
    '/location/family-flats-hinjewadi',
    '/location/resale-flats-life-republic',
    '/location/rental-flats-life-republic-hinjewadi',
    '/location/kolte-patil-hinjewadi-pune',
];

interface SectorEntry { slug: string }
interface BlogEntry { slug: string; image?: string; title: string; excerpt?: string }

// Sector-based routes from sectors.json
const sectorRoutes = [
    ...(sectorsData.sectors || []).map((s: SectorEntry) => `/location/${s.slug}`),
    ...(sectorsData.avenues || []).map((a: SectorEntry) => `/location/${a.slug}`),
    ...(sectorsData.localities || []).map((l: SectorEntry) => `/location/${l.slug}`),
];

// Market Reports, Artifacts & FAQ Topic routes
const marketReportRoutes = INSIGHTS_DATA.map(item => `/market-reports/${item.slug}`);
const artifactRoutes = RESEARCH_ARTIFACTS.map(item => `/artifacts/${item.slug}`);
const faqRoutes = FAQ_TOPICS.map(item => `/faqs/${item.slug}`);

async function generateSitemap() {
    console.log('🗺️  Generating Canonical Master Sitemap...');

    // Resolve Canonical Project Routes
    const projectRoutes: string[] = [];
    (projectsRegistry || []).forEach(lp => {
        const canonicalSlug = ID_TO_SLUG[lp.id] || lp.id;
        const route = `/projects/${canonicalSlug}`;
        if (!projectRoutes.includes(route)) {
            projectRoutes.push(route);
        }
    });

    // Resolve Media / Blog Routes
    const blogRoutes: string[] = [];
    (localBlogsData || []).forEach((lb: BlogEntry) => {
        const route = `/media-center/${lb.slug}`;
        if (!blogRoutes.includes(route)) {
            blogRoutes.push(route);
        }
    });

    // Resolve Insights Routes
    const insightRoutes = generateLongTailKeywords().map(k => `/insights/${k.slug}`);

    // Deduplicate all routes (including full pSEO location registry)
    const pseoRoutes = Object.keys(pseoRegistry).map(slug => `/location/${slug}`);
    const allRoutes = Array.from(new Set([
        ...staticRoutes,
        ...sectorRoutes,
        ...pseoRoutes,
        ...projectRoutes,
        ...blogRoutes,
        ...marketReportRoutes,
        ...artifactRoutes,
        ...faqRoutes,
        ...insightRoutes
    ]));

    const today = new Date().toISOString().split('T')[0];

    const escapeXml = (str: string) => {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&apos;');
    };

    const getImagesForRoute = (route: string): { loc: string; title: string; caption: string }[] => {
        const imgs: { loc: string; title: string; caption: string }[] = [];

        if (route === '/') {
            imgs.push(
                { loc: `${DOMAIN}/hero-new.webp`, title: 'Kolte Patil Life Republic Hinjewadi Master Skyline', caption: 'Kolte Patil Life Republic 390-Acre Integrated Gated Township Hinjewadi Pune' },
                { loc: `${DOMAIN}/images/home/master-layout-full.jpg`, title: 'Life Republic 390-Acre Master Layout Plan', caption: 'Master layout and 16 residential sectors map of Kolte Patil Life Republic' },
                { loc: `${DOMAIN}/images/gallery/clubhouse.webp`, title: 'Crimson Clubhouse & Sports Complex', caption: 'Olympic-length swimming pool, sports arena, and township lifestyle club' }
            );
        } else if (route === '/life-republic-sales-office-hinjewadi') {
            imgs.push(
                { loc: `${DOMAIN}/hero-new.webp`, title: 'Kolte Patil Life Republic Sales Office Hinjewadi', caption: 'Official sales office and VIP experience centre at Survey No. 74 Marunji Mulshi' },
                { loc: `${DOMAIN}/images/home/overview-img.jpg`, title: 'Life Republic Sales Office Gallery & Sample Flat', caption: 'Sample flats and project walkthroughs at Life Republic Sales Office' }
            );
        } else if (route.startsWith('/projects/')) {
            const slug = route.replace('/projects/', '');
            const proj = projectsRegistry.find(p => (ID_TO_SLUG[p.id] || p.id) === slug || p.id === slug);
            if (proj) {
                const cleanTitle = proj.title.split('|')[0].trim();
                const sectorPhrase = proj.location || 'Hinjewadi';
                if (proj.image) {
                    imgs.push({
                        loc: proj.image.startsWith('http') ? proj.image : `${DOMAIN}${proj.image}`,
                        title: `${cleanTitle} - Architectural Elevation`,
                        caption: `${cleanTitle} luxury residences in ${sectorPhrase}, Kolte Patil Life Republic Hinjewadi`
                    });
                }
                if (proj.masterLayout) {
                    imgs.push({
                        loc: proj.masterLayout.startsWith('http') ? proj.masterLayout : `${DOMAIN}${proj.masterLayout}`,
                        title: `${cleanTitle} Master Layout Plan`,
                        caption: `Master site and floor layout plan for ${cleanTitle} at Life Republic Hinjewadi`
                    });
                }
                if (Array.isArray(proj.gallery)) {
                    proj.gallery.slice(0, 8).forEach((g: string | { url?: string }, gIdx: number) => {
                        const gUrl = typeof g === 'string' ? g : g?.url;
                        if (gUrl) {
                            imgs.push({
                                loc: gUrl.startsWith('http') ? gUrl : `${DOMAIN}${gUrl}`,
                                title: `${cleanTitle} Architectural View ${gIdx + 1}`,
                                caption: `${cleanTitle} interior, podium, and facade perspective in ${sectorPhrase}, Life Republic Hinjewadi`
                            });
                        }
                    });
                }
                if (Array.isArray(proj.floorPlans)) {
                    proj.floorPlans.forEach((fp: string | { image?: string; type?: string; size?: string }, idx: number) => {
                        const fpImage = typeof fp === 'string' ? fp : fp?.image;
                        const fpType = typeof fp === 'string' ? `Floor Plan ${idx + 1}` : `${fp.type} Floor Plan (${fp.size || ''})`;
                        if (fpImage) {
                            imgs.push({
                                loc: fpImage.startsWith('http') ? fpImage : `${DOMAIN}${fpImage}`,
                                title: `${cleanTitle} - ${fpType}`,
                                caption: `${fpType} architectural layout at ${cleanTitle}, Kolte Patil Life Republic`
                            });
                        }
                    });
                }
            }
        } else if (route.startsWith('/media-center/')) {
            const slug = route.replace('/media-center/', '');
            const blog = (localBlogsData || []).find((b: BlogEntry) => b.slug === slug);
            if (blog && blog.image) {
                imgs.push({
                    loc: blog.image.startsWith('http') ? blog.image : `${DOMAIN}${blog.image}`,
                    title: blog.title,
                    caption: blog.excerpt || blog.title
                });
            }
        } else if (route === '/amenities') {
            imgs.push(
                { loc: `${DOMAIN}/images/gallery/clubhouse.webp`, title: 'Crimson Clubhouse Amenities', caption: 'World-class clubhouse and indoor sports facilities at Life Republic' },
                { loc: `${DOMAIN}/images/home/overview-img.jpg`, title: '3.5-Acre Central Urban Park', caption: 'Lush green botanical gardens and jogging tracks in Life Republic' }
            );
        } else if (route === '/township-guide' || route === '/location/kolte-patil-life-republic-master-plan') {
            imgs.push(
                { loc: `${DOMAIN}/images/home/master-layout-full.jpg`, title: '390-Acre Township Master Plan', caption: 'Kolte Patil Life Republic Hinjewadi 16-sector master layout map' }
            );
        } else if (route.startsWith('/artifacts/')) {
            const slug = route.replace('/artifacts/', '');
            const art = RESEARCH_ARTIFACTS.find(a => a.slug === slug);
            if (art) {
                imgs.push({
                    loc: `${DOMAIN}/images/home/master-township.webp`,
                    title: art.shortTitle,
                    caption: art.summary.slice(0, 160)
                });
            }
        } else if (route.startsWith('/market-reports/')) {
            const slug = route.replace('/market-reports/', '');
            const rep = INSIGHTS_DATA.find(r => r.slug === slug);
            if (rep?.image) {
                imgs.push({
                    loc: rep.image.startsWith('http') ? rep.image : `${DOMAIN}${rep.image}`,
                    title: rep.title,
                    caption: rep.excerpt.slice(0, 160)
                });
            }
        } else if (route === '/2-bhk-flats-in-hinjewadi' || route === '/3-bhk-flats-in-hinjewadi' || route === '/4-bhk-flats-in-hinjewadi' || route === '/row-houses-in-life-republic') {
            imgs.push({
                loc: `${DOMAIN}/images/gallery/eros/master-layout.webp`,
                title: 'Kolte Patil Life Republic Hinjewadi Residences',
                caption: '2, 2.5, 3, 4 BHK residences and 24K Espada row villas inside Life Republic Hinjewadi'
            });
        } else if (route === '/kolte-patil-projects-pune') {
            imgs.push(
                { loc: `${DOMAIN}/images/home/master-layout-full.jpg`, title: 'Kolte Patil Projects in Pune Portfolio Map', caption: 'All 24 Kolte Patil Pune developments anchored by Life Republic 390-acre Hinjewadi township' },
                { loc: `${DOMAIN}/images/home/overview-img.jpg`, title: 'Kolte Patil Pune 24K & Residential Architecture', caption: '24K luxury towers, townships, and commercial hubs across Pune West, PCMC, Kharadi & South Pune' }
            );
        } else if (route === '/pune-real-estate-infrastructure') {
            imgs.push(
                { loc: `${DOMAIN}/images/home/slider-1.webp`, title: 'Pune Metro Line 3 & Ring Road Corridor', caption: 'Pune Metro Line 3, PMRDA 110m Ring Road & Mumbai-Pune Missing Link impact on Kolte Patil Life Republic' },
                { loc: `${DOMAIN}/images/home/master-township.webp`, title: 'Life Republic 390-Acre On-Campus Civic Infrastructure', caption: '150-ft Spine Road, Crimson Anisha Global School, Captive Fire Station & 3.5-acre Urban Park' }
            );
        } else if (route.startsWith('/faqs/') || route === '/faqs') {
            const slug = route.replace('/faqs/', '');
            const topic = FAQ_TOPICS.find((t) => t.slug === slug);
            imgs.push({
                loc: `${DOMAIN}/images/gallery/clubhouse.webp`,
                title: topic ? topic.shortLabel : 'Kolte Patil Life Republic Master FAQ Guide',
                caption: topic ? topic.summary.slice(0, 160) : 'Verified answers on MahaRERA, floor plans, pricing, school, and Pune Metro connectivity at Life Republic'
            });
        } else if (route.startsWith('/location/') || route.startsWith('/insights/') || route === '/locations-directory' || route === '/2-bhk-flats-in-pune' || route === '/3-bhk-flats-in-pune' || route === '/4-bhk-flats-in-pune' || route === '/testimonials' || route === '/nri-corner' || route === '/connectivity') {
            const label = route.split('/').filter(Boolean).pop()?.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) || 'Life Republic';
            imgs.push({
                loc: `${DOMAIN}/images/home/overview-img.jpg`,
                title: `${label} — Kolte Patil Life Republic Hinjewadi`,
                caption: `${label} residences, connectivity, and MahaRERA corridor intelligence inside 390-acre Kolte Patil Life Republic Hinjewadi Pune`
            });
        }
        return imgs;
    };

    const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${allRoutes.map(route => {
    let priority = '0.8';
    let changefreq = 'weekly';

    if (route === '/') {
        priority = '1.0';
        changefreq = 'daily';
    } else if (route === '/projects' || route.startsWith('/projects/')) {
        priority = '0.9';
        changefreq = 'daily';
    } else if (route.startsWith('/location/')) {
        priority = '0.9';
        changefreq = 'weekly';
    } else if (
        route.startsWith('/media-center/') ||
        route.startsWith('/market-reports/') ||
        route.startsWith('/artifacts/') ||
        route.startsWith('/faqs/') ||
        route === '/artifacts' ||
        route === '/faqs'
    ) {
        priority = '0.85';
        changefreq = 'weekly';
    }

    const images = getImagesForRoute(route);
    const imageTags = images.length > 0 
        ? '\n' + images.map(img => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
      <image:caption>${escapeXml(img.caption)}</image:caption>
    </image:image>`).join('\n')
        : '';

    return `  <url>
    <loc>${DOMAIN}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${imageTags}
  </url>`;
}).join('\n')}
</urlset>`;

    fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapContent, 'utf-8');
    console.log(`✅ Canonical Sitemap generated with ${allRoutes.length} URLs (0 duplicate, 100% canonical).`);

    // Dedicated Google Image Sitemap (public/sitemap-images.xml)
    const imageUrlBlocks: string[] = [];
    let totalImagesIndexed = 0;
    for (const route of allRoutes) {
        const imgs = getImagesForRoute(route);
        if (imgs.length === 0) continue;
        const uniqueImgs = imgs.filter((img, idx, arr) => arr.findIndex((o) => o.loc === img.loc) === idx);
        totalImagesIndexed += uniqueImgs.length;
        const tags = uniqueImgs
            .map(
                (img) => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
      <image:caption>${escapeXml(img.caption)}</image:caption>
      <image:geo_location>Hinjewadi, Pune, Maharashtra, India</image:geo_location>
    </image:image>`
            )
            .join('\n');
        imageUrlBlocks.push(`  <url>\n    <loc>${DOMAIN}${route}</loc>\n${tags}\n  </url>`);
    }
    const imageSitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${imageUrlBlocks.join('\n')}
</urlset>`;
    fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap-images.xml'), imageSitemapContent, 'utf-8');
    console.log(`🖼️  Google Image Sitemap generated with ${totalImagesIndexed} verified images across ${imageUrlBlocks.length} pages.`);

    // Master Google Sitemap Index (public/sitemap-index.xml)
    // Strictly references only <urlset> sitemaps (no nested <sitemapindex> or <rss> per Google Sitemaps spec)
    const nowIso = new Date().toISOString();
    const sitemapIndexContent = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${DOMAIN}/sitemap.xml</loc>
    <lastmod>${nowIso}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${DOMAIN}/sitemap-silos-1.xml</loc>
    <lastmod>${nowIso}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${DOMAIN}/sitemap-images.xml</loc>
    <lastmod>${nowIso}</lastmod>
  </sitemap>
</sitemapindex>\n`;
    fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap-index.xml'), sitemapIndexContent, 'utf-8');
    console.log('🌐 Master Sitemap Index generated at public/sitemap-index.xml.');
}

try {
    if (!fs.existsSync(PUBLIC_DIR)) {
        fs.mkdirSync(PUBLIC_DIR, { recursive: true });
    }
    await generateSitemap();
    console.log('✨ Sitemap updated according to Google Standards.');
} catch (error) {
    console.error('❌ Failed to generate sitemap:', error);
    process.exit(1);
}
