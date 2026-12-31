import fs from 'node:fs';
import path from 'node:path';
import {
    ALL_ECOSYSTEM_PROJECTS,
    TOWNSHIP_AMENITIES_CATALOG,
    ECOSYSTEM_HUB_LINKS,
} from '../src/data/ecosystem-content';
import { AI_MODEL_CATALOG, TOWNSHIP_CORE_FACTS } from '../src/data/ai-knowledge';
import {
    PUNE_67_MICRO_MARKETS,
    KOLTE_PATIL_PUNE_PORTFOLIO,
    LIFE_REPUBLIC_PRECINCTS,
    PUNE_INFRASTRUCTURE_PROJECTS,
    PUNE_ZONE_SUMMARIES,
} from '../src/data/pune-real-estate-strategy';
import { RESEARCH_ARTIFACTS } from '../src/data/artifacts';
import { FAQ_TOPICS } from '../src/data/faq-encyclopedia';
import { INSIGHTS_DATA } from '../src/data/market-reports';
import blogs from '../src/data/blogs.json';

const payload = {
    $schema: 'https://schema.org/Dataset',
    generatedAt: new Date().toISOString().split('T')[0],
    version: '3.0.0',
    canonicalDomain: TOWNSHIP_CORE_FACTS.canonicalDomain,
    township: TOWNSHIP_CORE_FACTS,
    endpoints: {
        aiChat: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/api/ai-chat`,
        search: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/api/search`,
        mcp: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/api/mcp`,
        googleFetcher: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/api/google-fetcher`,
        leads: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/api/leads`,
        llmsTxt: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/llms.txt`,
        llmsFullTxt: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/llms-full.txt`,
        aiCatalog: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/.well-known/ai-catalog.json`,
        ardManifest: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/.well-known/ard.json`,
        agentCard: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/.well-known/agent-card.json`,
        sitemapIndex: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/sitemap-index.xml`,
        sitemap: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/sitemap.xml`,
        sitemapImages: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/sitemap-images.xml`,
        punePortfolioHub: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/kolte-patil-projects-pune`,
        puneInfrastructureHub: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/pune-real-estate-infrastructure`,
    },
    supportedModels: AI_MODEL_CATALOG,
    totalClusters: ALL_ECOSYSTEM_PROJECTS.length,
    totalArtifacts: RESEARCH_ARTIFACTS.length,
    totalFaqTopics: FAQ_TOPICS.length,
    totalBlogs: (blogs as unknown[]).length,
    totalMarketReports: INSIGHTS_DATA.length,
    puneMicroMarketCount: PUNE_67_MICRO_MARKETS.length,
    punePortfolioCount: KOLTE_PATIL_PUNE_PORTFOLIO.length,
    puneInfrastructureCount: PUNE_INFRASTRUCTURE_PROJECTS.length,
    lifeRepublicPrecinctCount: LIFE_REPUBLIC_PRECINCTS.length,
    puneCorridors: PUNE_ZONE_SUMMARIES,
    puneInfrastructure: PUNE_INFRASTRUCTURE_PROJECTS,
    puneMicroMarkets: PUNE_67_MICRO_MARKETS,
    punePortfolio: KOLTE_PATIL_PUNE_PORTFOLIO,
    lifeRepublicPrecincts: LIFE_REPUBLIC_PRECINCTS,
    clusters: ALL_ECOSYSTEM_PROJECTS.map((project) => ({
        ...project,
        url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/projects/${project.slug}`,
        artifactUrl: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/artifacts/${project.artifactSlug}`,
        faqUrl: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/faqs/${project.faqSlug}`,
    })),
    artifacts: RESEARCH_ARTIFACTS.map((a) => ({
        slug: a.slug,
        title: a.title,
        category: a.category,
        url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/artifacts/${a.slug}`,
    })),
    faqTopics: FAQ_TOPICS.map((f) => ({
        slug: f.slug,
        title: f.title,
        category: f.category,
        questionCount: f.faqs.length,
        url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/faqs/${f.slug}`,
    })),
    blogs: (blogs as { slug: string; title: string; category?: string }[]).map((b) => ({
        slug: b.slug,
        title: b.title,
        category: b.category || 'Township Guide',
        url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/media-center/${b.slug}`,
    })),
    marketReports: INSIGHTS_DATA.map((r) => ({
        slug: r.slug,
        title: r.title,
        category: r.category,
        url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/market-reports/${r.slug}`,
    })),
    amenities: TOWNSHIP_AMENITIES_CATALOG,
    hubs: ECOSYSTEM_HUB_LINKS.map((hub) => ({
        label: hub.label,
        path: hub.to,
        badge: hub.badge,
        url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}${hub.to}`,
    })),
};

const outPath = path.resolve(process.cwd(), 'public/township-knowledge.json');
fs.writeFileSync(outPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
console.log(
    `✅ Generated public/township-knowledge.json (${ALL_ECOSYSTEM_PROJECTS.length} clusters, ${RESEARCH_ARTIFACTS.length} artifacts, ${FAQ_TOPICS.length} FAQ topics, ${(blogs as unknown[]).length} blogs, ${INSIGHTS_DATA.length} reports, ${ECOSYSTEM_HUB_LINKS.length} hubs)`
);
