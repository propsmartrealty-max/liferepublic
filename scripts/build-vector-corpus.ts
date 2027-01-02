import fs from 'node:fs';
import path from 'node:path';
import {
    ALL_ECOSYSTEM_PROJECTS,
    TOWNSHIP_AMENITIES_CATALOG,
} from '../src/data/ecosystem-content';
import { TOWNSHIP_CORE_FACTS } from '../src/data/ai-knowledge';
import {
    PUNE_67_MICRO_MARKETS,
    KOLTE_PATIL_PUNE_PORTFOLIO,
    LIFE_REPUBLIC_PRECINCTS,
    PUNE_INFRASTRUCTURE_PROJECTS,
} from '../src/data/pune-real-estate-strategy';
import { RESEARCH_ARTIFACTS } from '../src/data/artifacts';
import { FAQ_TOPICS } from '../src/data/faq-encyclopedia';
import { INSIGHTS_DATA } from '../src/data/market-reports';
import blogs from '../src/data/blogs.json';

interface VectorDoc {
    id: string;
    text: string;
    metadata: {
        type: string;
        bhk: string;
        sector: string;
        title: string;
        subtitle: string;
        snippet: string;
        path: string;
        url: string;
        rera?: string;
        price?: string;
    };
}

const docs: VectorDoc[] = [];
const domain = TOWNSHIP_CORE_FACTS.canonicalDomain;

const addDoc = (doc: VectorDoc) => {
    const cleanText = doc.text.replace(/\s+/g, ' ').trim().slice(0, 650);
    const cleanSnippet = doc.metadata.snippet.replace(/\s+/g, ' ').trim().slice(0, 260);
    docs.push({
        ...doc,
        text: cleanText,
        metadata: {
            ...doc.metadata,
            title: doc.metadata.title.slice(0, 120),
            subtitle: doc.metadata.subtitle.slice(0, 160),
            snippet: cleanSnippet,
        },
    });
};

// 1. Core Township Knowledge
addDoc({
    id: 'core-township',
    text: `${TOWNSHIP_CORE_FACTS.name} Marunji Hinjewadi Pune 411057 390-acre integrated township starting ₹78L to ₹3.50 Cr across 16 sectors. No 1 BHK units (entry is 2 BHK Duet ₹79L*, Echoes ₹85L*). Sales office open 9 AM-7 PM daily. MahaRERA Agent ${TOWNSHIP_CORE_FACTS.mahareraAgent}.`,
    metadata: {
        type: 'core',
        bhk: '2bhk,3bhk,4bhk,villa,plot',
        sector: 'Township Overview',
        title: 'Kolte Patil Life Republic 390-Acre Integrated Township Overview',
        subtitle: 'Marunji, Hinjewadi Pune • 16 Sectors • ₹78L* – ₹3.50 Cr*',
        snippet: '390-acre integrated smart township 4.5 km from Hinjewadi Phase 1 IT Park featuring Anisha Global School, 3.5-acre Urban Park, and 150-ft Spine Road.',
        path: '/',
        url: `${domain}/`,
        rera: TOWNSHIP_CORE_FACTS.mahareraAgent,
        price: '₹78 Lakhs* – ₹3.50 Cr*',
    },
});

// 2. All 16 Life Republic Sectors/Clusters
for (const p of ALL_ECOSYSTEM_PROJECTS) {
    const pathUrl = `/projects/${p.slug}`;
    addDoc({
        id: `cluster-${p.id}`.slice(0, 60),
        text: `${p.name} in ${p.sector} Kolte Patil Life Republic Hinjewadi. ${p.typologyLabel}. Carpet ${p.carpetRange}. Starting price ${p.price}. Possession ${p.possession}. Status ${p.status}. MahaRERA ${p.rera}. ${p.idealFor} ${(p.highlights || []).join('. ')}`,
        metadata: {
            type: 'project',
            bhk: p.tags.join(','),
            sector: p.sector,
            title: `${p.name} (${p.sector})`,
            subtitle: `${p.typologyLabel} • ${p.carpetRange} • ${p.price} • MahaRERA ${p.rera}`,
            snippet: `${p.name} in ${p.sector} offers ${p.typologyLabel} (${p.carpetRange}) from ${p.price}, possession ${p.possession}, MahaRERA ${p.rera}.`,
            path: pathUrl,
            url: `${domain}${pathUrl}`,
            rera: p.rera,
            price: p.price,
        },
    });
}

// 3. All 24 Kolte Patil Pune Projects
for (const kp of KOLTE_PATIL_PUNE_PORTFOLIO) {
    const targetPath = kp.recommendedPath || '/kolte-patil-projects-pune';
    addDoc({
        id: `kp-pune-${kp.id}`.slice(0, 60),
        text: `${kp.name} by Kolte Patil Developers in ${kp.microMarket}, ${kp.zone}. Asset type: ${kp.assetType}. Configurations: ${kp.configurations}. ${kp.verifiedRera ? `MahaRERA ${kp.verifiedRera}. ` : ''}${kp.summary}`,
        metadata: {
            type: 'pune-project',
            bhk: kp.configurations.toLowerCase().replace(/\s+/g, ''),
            sector: kp.microMarket,
            title: `${kp.name} — ${kp.microMarket}, ${kp.zone}`,
            subtitle: `${kp.assetType} • ${kp.configurations}`,
            snippet: `${kp.name} (${kp.microMarket}, Pune): ${kp.configurations}. ${kp.summary}`,
            path: targetPath,
            url: `${domain}${targetPath}`,
            rera: kp.verifiedRera || undefined,
        },
    });
}

// 4. All 67 Pune Micro-Markets
for (const loc of PUNE_67_MICRO_MARKETS) {
    const pathUrl = `/locations-directory`;
    addDoc({
        id: `loc-${loc.id}`.slice(0, 60),
        text: `2 BHK 3 BHK 4 BHK flats in ${loc.name} (${loc.zone} Pune). ${loc.demandAnchor}. Infrastructure: ${loc.infrastructureProfile}. Buyer fit: ${loc.buyerFit}. Commute to Life Republic Hinjewadi: ${loc.commuteVsLifeRepublic}. Kolte Patil options: ${loc.koltePatilTouchpoints.join(', ')}.`,
        metadata: {
            type: 'micro-market',
            bhk: '2bhk,3bhk,4bhk',
            sector: loc.zone,
            title: `2, 3 & 4 BHK Flats in ${loc.name}, ${loc.zone}`,
            subtitle: `${loc.commuteVsLifeRepublic} to Life Republic Hinjewadi`,
            snippet: `${loc.name} (${loc.zone}): ${loc.demandAnchor}. Nearby Kolte Patil options: ${loc.koltePatilTouchpoints.join(', ')}.`,
            path: pathUrl,
            url: `${domain}${pathUrl}`,
        },
    });
}

// 5. Infrastructure Corridors & Precincts
for (const infra of PUNE_INFRASTRUCTURE_PROJECTS) {
    addDoc({
        id: `infra-${infra.id}`.slice(0, 60),
        text: `${infra.name} (${infra.category}, ${infra.corridor}). ${infra.status}. ${infra.commuteImpact}. ${infra.impactSummary} Connected projects: ${infra.connectedKoltePatilProjects.join(', ')}.`,
        metadata: {
            type: 'infrastructure',
            bhk: 'all',
            sector: 'Pune Infrastructure',
            title: infra.name,
            subtitle: `${infra.status} • ${infra.corridor}`,
            snippet: `${infra.name}: ${infra.impactSummary}`,
            path: '/pune-real-estate-infrastructure',
            url: `${domain}/pune-real-estate-infrastructure`,
        },
    });
}

for (const pre of LIFE_REPUBLIC_PRECINCTS) {
    const pathUrl = pre.targetPath || `/location/${pre.slug}`;
    addDoc({
        id: `precinct-${pre.slug}`.slice(0, 60),
        text: `${pre.term} inside Kolte Patil Life Republic (${pre.mappedSectors}). Clusters: ${pre.primaryClusters.join(', ')}. ${pre.description}`,
        metadata: {
            type: 'sector',
            bhk: 'all',
            sector: pre.mappedSectors,
            title: pre.term,
            subtitle: `${pre.mappedSectors} • ${pre.primaryClusters.join(', ')}`,
            snippet: pre.description,
            path: pathUrl,
            url: `${domain}${pathUrl}`,
        },
    });
}

// 6. Research Artifacts (31)
for (const art of RESEARCH_ARTIFACTS) {
    const pathUrl = `/artifacts/${art.slug}`;
    addDoc({
        id: `art-${art.slug}`.slice(0, 60),
        text: `${art.title} (${art.category}). ${art.summary}`,
        metadata: {
            type: 'artifact',
            bhk: 'all',
            sector: art.category,
            title: art.shortTitle || art.title,
            subtitle: `${art.category} Research Artifact`,
            snippet: art.summary,
            path: pathUrl,
            url: `${domain}${pathUrl}`,
        },
    });
}

// 7. FAQ Topics (24)
for (const topic of FAQ_TOPICS) {
    const pathUrl = `/faqs/${topic.slug}`;
    const qaPreview = topic.faqs.slice(0, 3).map((f) => `${f.question} ${f.answer}`).join(' ');
    addDoc({
        id: `faq-${topic.slug}`.slice(0, 60),
        text: `${topic.title} (${topic.sectorOrScope}). ${topic.summary} Price ${topic.priceRange}. RERA ${topic.reraTag}. ${qaPreview}`,
        metadata: {
            type: 'faq',
            bhk: 'all',
            sector: topic.sectorOrScope,
            title: topic.shortLabel,
            subtitle: `${topic.sectorOrScope} • ${topic.priceRange} • ${topic.reraTag}`,
            snippet: topic.summary,
            path: pathUrl,
            url: `${domain}${pathUrl}`,
            rera: topic.reraTag,
            price: topic.priceRange,
        },
    });
}

// 8. Market Reports (17) & Blogs (28) & Amenities
for (const rep of INSIGHTS_DATA) {
    const pathUrl = `/market-reports/${rep.slug}`;
    addDoc({
        id: `rep-${rep.slug}`.slice(0, 60),
        text: `${rep.title} (${rep.category}). ${rep.excerpt}`,
        metadata: {
            type: 'report',
            bhk: 'all',
            sector: rep.category,
            title: rep.title,
            subtitle: `${rep.category} • ${rep.readTime}`,
            snippet: rep.excerpt,
            path: pathUrl,
            url: `${domain}${pathUrl}`,
        },
    });
}

for (const blog of blogs as { slug: string; title: string; category: string; excerpt: string; readTime?: string }[]) {
    const pathUrl = `/media-center/${blog.slug}`;
    addDoc({
        id: `blog-${blog.slug}`.slice(0, 60),
        text: `${blog.title} (${blog.category}). ${blog.excerpt}`,
        metadata: {
            type: 'blog',
            bhk: 'all',
            sector: blog.category,
            title: blog.title,
            subtitle: `${blog.category} • ${blog.readTime || 'Editorial Guide'}`,
            snippet: blog.excerpt,
            path: pathUrl,
            url: `${domain}${pathUrl}`,
        },
    });
}

for (const am of TOWNSHIP_AMENITIES_CATALOG) {
    addDoc({
        id: `amen-${am.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`.slice(0, 60),
        text: `Life Republic Amenities: ${am.category} (${am.sectorCoverage}). ${am.summary} Includes: ${am.items.map((i) => i.name).join(', ')}.`,
        metadata: {
            type: 'amenity',
            bhk: 'all',
            sector: am.sectorCoverage,
            title: am.category,
            subtitle: `${am.sectorCoverage} • Township Amenities`,
            snippet: `${am.category}: ${am.items.map((i) => i.name).join(', ')}`,
            path: '/amenities',
            url: `${domain}/amenities`,
        },
    });
}

const outPath = path.resolve(
    '/Users/vikasyewle/.gemini/antigravity/brain/a7780671-10fe-4411-b5d1-576be966eee7/scratch/vector-corpus.json'
);
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(docs, null, 2));
console.log(`Exported ${docs.length} semantic vector documents -> ${outPath}`);
