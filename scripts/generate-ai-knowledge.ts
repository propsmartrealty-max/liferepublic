import fs from 'node:fs';
import path from 'node:path';
import {
    ALL_ECOSYSTEM_PROJECTS,
    TOWNSHIP_AMENITIES_CATALOG,
    ECOSYSTEM_HUB_LINKS,
} from '../src/data/ecosystem-content';
import { AI_MODEL_CATALOG, TOWNSHIP_CORE_FACTS } from '../src/data/ai-knowledge';

const payload = {
    $schema: 'https://schema.org/Dataset',
    generatedAt: new Date().toISOString().split('T')[0],
    version: '2.0.0',
    canonicalDomain: TOWNSHIP_CORE_FACTS.canonicalDomain,
    township: TOWNSHIP_CORE_FACTS,
    endpoints: {
        aiChat: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/api/ai-chat`,
        search: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/api/search`,
        leads: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/api/leads`,
        llmsTxt: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/llms.txt`,
        llmsFullTxt: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/llms-full.txt`,
        aiCatalog: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/.well-known/ai-catalog.json`,
        sitemap: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/sitemap.xml`,
    },
    supportedModels: AI_MODEL_CATALOG,
    totalClusters: ALL_ECOSYSTEM_PROJECTS.length,
    clusters: ALL_ECOSYSTEM_PROJECTS.map((project) => ({
        ...project,
        url: `${TOWNSHIP_CORE_FACTS.canonicalDomain}/projects/${project.slug}`,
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
console.log(`✅ Generated public/township-knowledge.json (${ALL_ECOSYSTEM_PROJECTS.length} clusters, ${ECOSYSTEM_HUB_LINKS.length} hubs)`);
