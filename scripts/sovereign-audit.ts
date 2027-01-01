import fs from 'fs';
import path from 'path';

console.log('🛡️  Starting Sovereign Anomaly & SEO Audit...');

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SRC_DIR = path.resolve(process.cwd(), 'src');
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
let errorCount = 0;
let fileCount = 0;

function walkAllFiles(dir: string, callback: (filepath: string) => void) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filepath = path.join(dir, file);
        if (fs.statSync(filepath).isDirectory()) {
            walkAllFiles(filepath, callback);
        } else {
            callback(filepath);
        }
    }
}

function walkDir(dir: string, callback: (filepath: string) => void) {
    walkAllFiles(dir, (filepath) => {
        if (filepath.endsWith('.html')) callback(filepath);
    });
}

const seenTitles = new Map<string, string>();
const seenDescriptions = new Map<string, string>();

const titleRegex = /<title>(.*?)<\/title>/gi;
const descRegex = /<meta name="description" content="(.*?)"/gi;
const canonicalRegex = /<link rel="canonical" href="(.*?)"/gi;
const hreflangRegex = /<link\s+[^>]*rel=["']alternate["'][^>]*hreflang=["'](en-IN|x-default)["'][^>]*href=["']([^"']*)["'][^>]*>/gi;
const ogImageAltRegex = /<meta\s+[^>]*property=["']og:image:alt["'][^>]*content=["']([^"']*)["'][^>]*>/i;
const twitterImageAltRegex = /<meta\s+[^>]*name=["']twitter:image:alt["'][^>]*content=["']([^"']*)["'][^>]*>/i;
const schemaRegex = /<script\s+[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
const supabaseBrokenRegex = /https:\/\/tjgrjtdudzupmzkmjfiu\.supabase\.co\/storage\/v1\/object\/public\/projects\/[^'"\s`]+/i;
const lazyImageRegex = /<img\b(?![^>]*\bloading=["']lazy["'])[^>]*>/gi;
const imgTagRegex = /<img\b[^>]*>/gi;
const imgAltExtractRegex = /\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i;
const jsxEmptyAltRegex = /\balt\s*=\s*(?:""|''|\{\s*""\s*\}|\{\s*''\s*\})/i;

function extractJsxImgTags(source: string): string[] {
    const tags: string[] = [];
    const startRe = /<(?:img|motion\.img)(?=[\s/>])/g;
    let match: RegExpExecArray | null;
    while ((match = startRe.exec(source)) !== null) {
        let i = match.index + match[0].length;
        let braceDepth = 0;
        let quote: string | null = null;
        while (i < source.length) {
            const ch = source[i];
            if (quote) {
                if (ch === quote && source[i - 1] !== '\\') quote = null;
            } else if (ch === '"' || ch === "'") {
                quote = ch;
            } else if (ch === '{') {
                braceDepth++;
            } else if (ch === '}') {
                if (braceDepth > 0) braceDepth--;
            } else if (ch === '>' && braceDepth === 0) {
                tags.push(source.slice(match.index, i + 1));
                break;
            }
            i++;
        }
    }
    return tags;
}
const sensitiveLeakRegex = /propsmart|propsmartrealty@gmail\.com/i;
const legacyDomainRegex = new RegExp('liferepublic' + '\\.in', 'i');
const FUNCTIONS_DIR = path.resolve(process.cwd(), 'functions');
const SCRIPTS_DIR = path.resolve(process.cwd(), 'scripts');
const genericAlts = new Set([
    'architecture',
    'infrastructure',
    'attendee',
    'master layout',
    'image',
    'image preview',
    'photo',
    'banner',
    'logo',
    'sovereign life',
    'sovereign greenery',
    'co-working space',
    'smart home',
    'life republic',
    'kolte patil life republic',
]);

walkDir(DIST_DIR, (filepath) => {
    fileCount++;
    const content = fs.readFileSync(filepath, 'utf8');
    const relativePath = path.relative(DIST_DIR, filepath);

    if (
        relativePath === 'template.html' ||
        relativePath === 'app-shell.html' ||
        relativePath.startsWith('google') ||
        relativePath.startsWith('server/google')
    ) {
        return;
    }

    const titles = [...content.matchAll(titleRegex)];
    const descs = [...content.matchAll(descRegex)];
    const canonicals = [...content.matchAll(canonicalRegex)];
    const schemas = [...content.matchAll(schemaRegex)];

    if (titles.length === 0 || !titles[0][1].trim()) {
        console.error(`❌ [Anomaly: SEO] Missing or empty <title> in ${relativePath}`);
        errorCount++;
    } else if (titles.length > 1) {
        console.error(`❌ [Anomaly: SEO] Duplicate <title> tags (${titles.length}) in ${relativePath}`);
        errorCount++;
    }

    if (descs.length === 0 || !descs[0][1].trim()) {
        console.error(`❌ [Anomaly: SEO] Missing or empty meta description in ${relativePath}`);
        errorCount++;
    } else if (descs.length > 1) {
        console.error(`❌ [Anomaly: SEO] Duplicate meta description (${descs.length}) in ${relativePath}`);
        errorCount++;
    }

    if (canonicals.length === 0 || !canonicals[0][1].trim()) {
        console.error(`❌ [Anomaly: SEO] Missing canonical URL in ${relativePath}`);
        errorCount++;
    } else if (canonicals.length > 1) {
        console.error(`❌ [Anomaly: SEO] Conflicting/duplicate canonical tags (${canonicals.length}) in ${relativePath}`);
        errorCount++;
    }

    if (schemas.length === 0) {
        console.error(`❌ [Anomaly: SEO] Missing JSON-LD Schema (application/ld+json) in ${relativePath}`);
        errorCount++;
    } else {
        // Verify JSON validity, defined #primaryimage nodes, and zero duplicate AggregateRatings per entity @id
        const aggIds = new Set<string>();
        const definedIds = new Set<string>();
        const referencedPrimaryImageIds = new Set<string>();
        for (const s of schemas) {
            try {
                const parsed = JSON.parse(s[1]);
                const items = Array.isArray(parsed) ? parsed : parsed['@graph'] || [parsed];
                for (const item of items) {
                    if (item && typeof item === 'object') {
                        if (typeof item['@id'] === 'string') {
                            definedIds.add(item['@id']);
                        }
                        if (item.primaryImageOfPage && typeof item.primaryImageOfPage['@id'] === 'string') {
                            referencedPrimaryImageIds.add(item.primaryImageOfPage['@id']);
                        }
                        if (item.aggregateRating) {
                            const key = item['@id'] || item.name || item['@type'] || 'default';
                            if (aggIds.has(key)) {
                                console.error(`❌ [Anomaly: RichResults] Duplicate AggregateRating for "${key}" in ${relativePath}`);
                                errorCount++;
                            }
                            aggIds.add(key);
                        }
                    }
                }
            } catch (e: unknown) {
                console.error(`❌ [Anomaly: SEO] Malformed JSON-LD in ${relativePath}: ${e instanceof Error ? e.message : String(e)}`);
                errorCount++;
            }
        }
        for (const refId of referencedPrimaryImageIds) {
            if (!definedIds.has(refId)) {
                console.error(`❌ [Anomaly: JSON-LD] Dangling primaryImageOfPage reference "${refId}" with no ImageObject node in ${relativePath}`);
                errorCount++;
            }
        }
    }

    // HTML5 Living Standard & Canonical Calibration Verification
    if (!/^<!doctype html>/i.test(content.trimStart()) || !/<html\s+lang="en-IN"/i.test(content)) {
        console.error(`❌ [Anomaly: HTML5] Missing <!doctype html> or <html lang="en-IN"> in ${relativePath}`);
        errorCount++;
    }
    const pageCanonical = canonicals[0]?.[1]?.trim() || '';
    const hreflangMatches = [...content.matchAll(hreflangRegex)];
    if (pageCanonical && !/^(404|thank-you)\.html$/i.test(relativePath)) {
        if (hreflangMatches.length < 2) {
            console.error(`❌ [Anomaly: HTML5Hreflang] Missing self-referencing hreflang en-IN/x-default in ${relativePath}`);
            errorCount++;
        } else {
            for (const hl of hreflangMatches) {
                if (hl[2] !== pageCanonical) {
                    console.error(`❌ [Anomaly: HTML5Hreflang] Conflicting hreflang "${hl[1]}" -> "${hl[2]}" vs canonical "${pageCanonical}" in ${relativePath}`);
                    errorCount++;
                }
            }
        }
    }
    if (!/^(404|thank-you|index-template)\.html$/i.test(relativePath)) {
        const decodeEntities = (s: string) =>
            s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
        const rawTitle = titles[0]?.[1]?.trim() || '';
        const decodedTitle = decodeEntities(rawTitle);
        if (decodedTitle.length < 30 || decodedTitle.length > 60) {
            console.error(`❌ [Anomaly: HTML5Title] Title out of 30-60 chars (${decodedTitle.length}) in ${relativePath}: ${decodedTitle}`);
            errorCount++;
        }
        if (/\([^)]*$/.test(decodedTitle)) {
            console.error(`❌ [Anomaly: HTML5Title] Unclosed parenthesis in ${relativePath}: ${decodedTitle}`);
            errorCount++;
        }
        const prevTitleFile = seenTitles.get(decodedTitle);
        if (prevTitleFile) {
            console.error(`❌ [Anomaly: HTML5Title] Duplicate title "${decodedTitle}" across ${prevTitleFile} and ${relativePath}`);
            errorCount++;
        } else {
            seenTitles.set(decodedTitle, relativePath);
        }

        const rawDesc = descs[0]?.[1]?.trim() || '';
        const decodedDesc = decodeEntities(rawDesc);
        if (decodedDesc.length < 110 || decodedDesc.length > 160) {
            console.error(`❌ [Anomaly: HTML5Desc] Description out of 110-160 chars (${decodedDesc.length}) in ${relativePath}: ${decodedDesc}`);
            errorCount++;
        }
        const prevDescFile = seenDescriptions.get(decodedDesc);
        if (prevDescFile) {
            console.error(`❌ [Anomaly: HTML5Desc] Duplicate description "${decodedDesc}" across ${prevDescFile} and ${relativePath}`);
            errorCount++;
        } else {
            seenDescriptions.set(decodedDesc, relativePath);
        }
    }

    if (content.includes('noindex') && !/^(404|thank-you)\.html$/i.test(relativePath)) {
        console.error(`❌ [Anomaly: Indexing] Page contains noindex directive in ${relativePath}`);
        errorCount++;
    }

    if (supabaseBrokenRegex.test(content)) {
        console.error(`❌ [Anomaly: Structural] Dead Supabase image link detected in ${relativePath}`);
        errorCount++;
    }

    if (content.includes('<div id="root"></div>') || content.includes('<div id="root" data-reactroot=""></div>')) {
        console.warn(`⚠️  [Anomaly Warning] Empty React root detected in ${relativePath}. Check SSR rendering.`);
    }

    const nonLazyImages = [...content.matchAll(lazyImageRegex)];
    if (nonLazyImages.length > 3) {
        console.warn(`⚠️  [Core Web Vitals Warning] ${nonLazyImages.length} images found without loading="lazy" in ${relativePath}. High risk for LCP/Network inflation.`);
    }

    // Verify og:image:alt and twitter:image:alt meta tags
    const ogAltMatch = content.match(ogImageAltRegex);
    const twitterAltMatch = content.match(twitterImageAltRegex);
    if (!ogAltMatch || ogAltMatch[1].trim().length < 10) {
        console.error(`❌ [Anomaly: ImageSEO] Missing or short og:image:alt meta tag in ${relativePath}`);
        errorCount++;
    }
    if (!twitterAltMatch || twitterAltMatch[1].trim().length < 10) {
        console.error(`❌ [Anomaly: ImageSEO] Missing or short twitter:image:alt meta tag in ${relativePath}`);
        errorCount++;
    }

    // Audit every rendered <img> in dist HTML for descriptive alt attributes and non-empty src
    const imgTags = [...content.matchAll(imgTagRegex)];
    for (const match of imgTags) {
        const tag = match[0];
        if (/\bsrc\s*=\s*(?:"\s*"|'\s*')/i.test(tag) || !/\bsrc\s*=/i.test(tag)) {
            console.error(`❌ [Anomaly: ImageSrc] Empty or missing img src in ${relativePath}`);
            errorCount++;
        }
        const altMatch = tag.match(imgAltExtractRegex);
        const altVal = (altMatch?.[1] ?? altMatch?.[2] ?? '').trim();
        if (!altMatch || altVal.length < 10 || genericAlts.has(altVal.toLowerCase())) {
            console.error(`❌ [Anomaly: ImageAlt] Missing, empty, or generic img alt="${altVal}" in ${relativePath}`);
            errorCount++;
        }
    }

    // Enforce SSR <main> content depth, non-empty <h1>, and internal linking gates
    const isUtilityOrLegal =
        /^(404|search|privacy-policy|terms-of-service|disclaimer|thank-you|index-template)\.html$/i.test(relativePath) ||
        relativePath.startsWith('server/');
    const mainMatch = content.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
    if (mainMatch && !isUtilityOrLegal) {
        const mainCount = [...content.matchAll(/<main\b/gi)].length;
        const h1Matches = [...content.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
        if (mainCount !== 1 || !content.includes('id="main-content"')) {
            console.error(`❌ [Anomaly: HTML5Landmark] Expected exactly 1 <main id="main-content"> (found ${mainCount}) in ${relativePath}`);
            errorCount++;
        }
        if (h1Matches.length !== 1) {
            console.error(`❌ [Anomaly: HTML5Heading] Expected exactly 1 <h1> (found ${h1Matches.length}) in ${relativePath}`);
            errorCount++;
        }
        const mainHtml = mainMatch[1];
        const primaryH1 = (h1Matches[0]?.[1] ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (primaryH1.length < 5) {
            console.error(`❌ [Anomaly: SSRHeading] Missing or empty <h1> in ${relativePath}`);
            errorCount++;
        }

        const plainMainText = mainHtml
            .replace(/<(script|style|noscript|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
            .replace(/<[^>]+>/g, ' ')
            .replace(/&[a-z0-9#]+;/gi, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        const wordCount = plainMainText ? plainMainText.split(' ').filter(Boolean).length : 0;
        if (wordCount < 450) {
            console.error(`❌ [Anomaly: SSRThinContent] <main> has only ${wordCount} words (< 450) in ${relativePath}`);
            errorCount++;
        }

        const internalMainLinks = [...mainHtml.matchAll(/<a\b[^>]*\bhref\s*=\s*(?:"(\/[^"]*)"|'(\/[^']*)')/gi)];
        if (internalMainLinks.length < 10) {
            console.error(`❌ [Anomaly: SSRInternalLinks] <main> has only ${internalMainLinks.length} internal links (< 10) in ${relativePath}`);
            errorCount++;
        }
    }
});

// Audit TSX/HTML sources for missing or empty alt props on <img> / <motion.img>
walkAllFiles(SRC_DIR, (filepath) => {
    if (!/\.(tsx?|jsx?)$/.test(filepath)) return;
    const txt = fs.readFileSync(filepath, 'utf8');
    const rel = path.relative(process.cwd(), filepath);

    if (sensitiveLeakRegex.test(txt)) {
        console.error(`❌ [Anomaly: Privacy] Restricted identifier exposed in UI source: ${rel}`);
        errorCount++;
    }
    if (legacyDomainRegex.test(txt)) {
        console.error(`❌ [Anomaly: Domain] Legacy unhyphenated domain reference in UI source: ${rel}`);
        errorCount++;
    }

    const jsxImgs = extractJsxImgTags(txt);
    for (const tag of jsxImgs) {
        if (!/\balt\s*=/.test(tag) || jsxEmptyAltRegex.test(tag)) {
            console.error(`❌ [Anomaly: SourceImageAlt] <img> missing non-empty alt prop in ${rel}`);
            errorCount++;
        }
    }
});

// Audit built bundle (dist), public/, functions/, scripts/, and index.html
for (const dir of [DIST_DIR, PUBLIC_DIR]) {
    walkAllFiles(dir, (filepath) => {
        if (!/\.(js|mjs|cjs|html|json|xml|txt|css|svg)$/i.test(filepath)) return;
        const txt = fs.readFileSync(filepath, 'utf8');
        if (sensitiveLeakRegex.test(txt)) {
            console.error(`❌ [Anomaly: Privacy] Restricted identifier exposed in artifact: ${path.relative(process.cwd(), filepath)}`);
            errorCount++;
        }
        if (legacyDomainRegex.test(txt)) {
            console.error(`❌ [Anomaly: Domain] Legacy unhyphenated domain reference in artifact: ${path.relative(process.cwd(), filepath)}`);
            errorCount++;
        }
    });
}
for (const dir of [FUNCTIONS_DIR, SCRIPTS_DIR]) {
    walkAllFiles(dir, (filepath) => {
        if (!/\.(ts|tsx|js|jsx|cjs|mjs)$/i.test(filepath)) return;
        const txt = fs.readFileSync(filepath, 'utf8');
        if (legacyDomainRegex.test(txt)) {
            console.error(`❌ [Anomaly: Domain] Legacy unhyphenated domain reference in ${path.relative(process.cwd(), filepath)}`);
            errorCount++;
        }
    });
}
if (fs.existsSync('index.html')) {
    const indexHtml = fs.readFileSync('index.html', 'utf8');
    if (sensitiveLeakRegex.test(indexHtml)) {
        console.error('❌ [Anomaly: Privacy] Restricted identifier exposed in index.html');
        errorCount++;
    }
    if (legacyDomainRegex.test(indexHtml)) {
        console.error('❌ [Anomaly: Domain] Legacy unhyphenated domain reference in index.html');
        errorCount++;
    }
}

// Verify sitemap <image:loc> on https://life-republic.in resolves to existing files in public/
const mainSitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');
if (fs.existsSync(mainSitemapPath)) {
    const sitemapTxt = fs.readFileSync(mainSitemapPath, 'utf8');
    const imageLocs = [...sitemapTxt.matchAll(/<image:loc>(https:\/\/life-republic\.in[^<]+)<\/image:loc>/g)];
    for (const m of imageLocs) {
        const relAsset = decodeURIComponent(m[1].replace('https://life-republic.in', ''));
        if (!fs.existsSync(path.join(PUBLIC_DIR, relAsset))) {
            console.error(`❌ [Anomaly: SitemapImage] Missing image file referenced in sitemap.xml: ${m[1]}`);
            errorCount++;
        }
    }
}

// Audit AI endpoints, structured GEO knowledge feeds, frontier crawler directives, and zero stale RERA/key exposure
const requiredAiFiles = [
    path.join(FUNCTIONS_DIR, 'api/ai-chat.ts'),
    path.join(FUNCTIONS_DIR, 'api/search.ts'),
    path.join(FUNCTIONS_DIR, 'api/mcp.ts'),
    path.join(FUNCTIONS_DIR, 'api/google-fetcher.ts'),
    path.join(PUBLIC_DIR, 'llms.txt'),
    path.join(PUBLIC_DIR, 'llms-full.txt'),
    path.join(PUBLIC_DIR, 'township-knowledge.json'),
    path.join(PUBLIC_DIR, 'ai-catalog.json'),
    path.join(PUBLIC_DIR, '.well-known/ai-catalog.json'),
    path.join(PUBLIC_DIR, '.well-known/ard.json'),
    path.join(PUBLIC_DIR, '.well-known/agent-card.json'),
    path.join(PUBLIC_DIR, '.well-known/llms.txt'),
    path.join(PUBLIC_DIR, 'robots.txt'),
];
for (const filePath of requiredAiFiles) {
    if (!fs.existsSync(filePath)) {
        console.error(`❌ [Anomaly: AIGEO] Missing required AI readiness artifact: ${path.relative(process.cwd(), filePath)}`);
        errorCount++;
    }
}

for (const manifestPath of [
    path.join(PUBLIC_DIR, '.well-known/ard.json'),
    path.join(PUBLIC_DIR, '.well-known/ai-catalog.json'),
    path.join(PUBLIC_DIR, 'ai-catalog.json'),
]) {
    if (fs.existsSync(manifestPath)) {
        try {
            const parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
            const rel = path.relative(process.cwd(), manifestPath);
            if ('$schema' in parsed || parsed.specVersion !== '1.0' || !Array.isArray(parsed.entries) || parsed.entries.length === 0) {
                console.error(`❌ [Anomaly: AIGEO] ARD manifest schema invalid in ${rel}`);
                errorCount++;
            } else {
                for (const entry of parsed.entries) {
                    if (!/^urn:air:life-republic\.in:[^:]+(?::[^:]+)?$/i.test(String(entry.identifier || ''))) {
                        console.error(`❌ [Anomaly: AIGEO] Invalid ARD entry identifier "${entry.identifier}" in ${rel}`);
                        errorCount++;
                    }
                    if (!Array.isArray(entry.representativeQueries) || entry.representativeQueries.length < 2 || entry.representativeQueries.length > 5) {
                        console.error(`❌ [Anomaly: AIGEO] Entry "${entry.identifier}" requires 2-5 representativeQueries in ${rel}`);
                        errorCount++;
                    }
                    if (!/^application\//.test(String(entry.type || ''))) {
                        console.error(`❌ [Anomaly: AIGEO] Entry "${entry.identifier}" uses non-standard ARD media type "${entry.type}" in ${rel}`);
                        errorCount++;
                    }
                }
            }
        } catch (e: unknown) {
            console.error(`❌ [Anomaly: AIGEO] Malformed JSON in ARD manifest ${manifestPath}: ${e instanceof Error ? e.message : String(e)}`);
            errorCount++;
        }
    }
}

const knowledgeJsonPath = path.join(DIST_DIR, 'township-knowledge.json');
if (!fs.existsSync(knowledgeJsonPath)) {
    console.error('❌ [Anomaly: AIGEO] dist/township-knowledge.json missing from build output');
    errorCount++;
} else {
    try {
        const parsedKnowledge = JSON.parse(fs.readFileSync(knowledgeJsonPath, 'utf8'));
        if (parsedKnowledge.totalClusters !== 16 || !Array.isArray(parsedKnowledge.clusters) || parsedKnowledge.clusters.length !== 16) {
            console.error(`❌ [Anomaly: AIGEO] Expected 16 clusters in township-knowledge.json, found ${parsedKnowledge.totalClusters}`);
            errorCount++;
        }
        if (!Array.isArray(parsedKnowledge.supportedModels) || parsedKnowledge.supportedModels.length < 9) {
            console.error('❌ [Anomaly: AIGEO] Supported AI models list incomplete in township-knowledge.json');
            errorCount++;
        }
    } catch (e: unknown) {
        console.error(`❌ [Anomaly: AIGEO] Invalid JSON in dist/township-knowledge.json: ${e instanceof Error ? e.message : String(e)}`);
        errorCount++;
    }
}

const robotsPath = path.join(PUBLIC_DIR, 'robots.txt');
if (fs.existsSync(robotsPath)) {
    const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
    const requiredBots = [
        'GPTBot',
        'OAI-SearchBot',
        'ChatGPT-User',
        'ClaudeBot',
        'Claude-User',
        'Claude-SearchBot',
        'PerplexityBot',
        'Google-Extended',
        'Google-CloudVertexBot',
        'Applebot-Extended',
        'Meta-ExternalAgent',
        'GrokBot',
        'DeepSeekBot',
        'MistralAI-User',
        'DuckAssistBot',
        'cohere-ai',
    ];
    for (const bot of requiredBots) {
        if (!robotsTxt.includes(bot)) {
            console.error(`❌ [Anomaly: AICrawler] ${bot} missing from public/robots.txt`);
            errorCount++;
        }
    }
    if (!robotsTxt.includes('/api/ai-chat') || !robotsTxt.includes('/api/search') || !robotsTxt.includes('/township-knowledge.json')) {
        console.error('❌ [Anomaly: AICrawler] Missing /api/ai-chat, /api/search, or /township-knowledge.json allowance in public/robots.txt');
        errorCount++;
    }
}

const staleReraRegex = /\b(P52100028753|P52100052344|P52100054789|P52100049756|P52100030584|P52100051288)\b/;
const clientKeyLeakRegex = /\b(AIza[0-9A-Za-z_-]{20,}|sk-[0-9A-Za-z_-]{20,}|VITE_GEMINI_API_KEY)\b/;
for (const dir of [SRC_DIR, DIST_DIR, PUBLIC_DIR]) {
    walkAllFiles(dir, (filepath) => {
        if (!/\.(ts|tsx|js|mjs|cjs|html|json|txt)$/i.test(filepath)) return;
        const txt = fs.readFileSync(filepath, 'utf8');
        const rel = path.relative(process.cwd(), filepath);
        if (staleReraRegex.test(txt)) {
            console.error(`❌ [Anomaly: Grounding] Hallucinated/stale RERA ID detected in ${rel}`);
            errorCount++;
        }
        if (clientKeyLeakRegex.test(txt)) {
            console.error(`❌ [Anomaly: AISecurity] Potential AI secret key or client Gemini key reference in ${rel}`);
            errorCount++;
        }
    });
}

// Core Web Vitals (Mobile LCP / Preload / Asset Payload / Edge Bypass) Audit Gates
const mobileHeroDir = path.join(PUBLIC_DIR, 'images', 'mobile-hero');
if (!fs.existsSync(mobileHeroDir)) {
    console.error('❌ [Anomaly: CWV] public/images/mobile-hero directory is missing');
    errorCount++;
} else {
    const mobileHeroFiles = fs.readdirSync(mobileHeroDir).filter((f) => f.endsWith('.webp'));
    if (mobileHeroFiles.length === 0) {
        console.error('❌ [Anomaly: CWV] No .webp assets found in public/images/mobile-hero');
        errorCount++;
    }
    for (const file of mobileHeroFiles) {
        const sizeBytes = fs.statSync(path.join(mobileHeroDir, file)).size;
        if (sizeBytes > 80 * 1024) {
            console.error(`❌ [Anomaly: CWV] Mobile hero asset too large (${(sizeBytes / 1024).toFixed(1)} KB > 80 KB): public/images/mobile-hero/${file}`);
            errorCount++;
        }
    }
}

walkAllFiles(SRC_DIR, (filepath) => {
    if (!/\.(ts|tsx|js|jsx|css)$/i.test(filepath)) return;
    const txt = fs.readFileSync(filepath, 'utf8');
    if (/aerial-(?:sunset|night)\.png/i.test(txt)) {
        const rel = path.relative(process.cwd(), filepath);
        console.error(`❌ [Anomaly: CWV] Heavy aerial PNG reference found in ${rel}; use optimized .webp instead`);
        errorCount++;
    }
});

const routesJsonPath = path.join(PUBLIC_DIR, '_routes.json');
if (!fs.existsSync(routesJsonPath)) {
    console.error('❌ [Anomaly: EdgeCache] public/_routes.json is missing');
    errorCount++;
} else {
    try {
        const routesCfg = JSON.parse(fs.readFileSync(routesJsonPath, 'utf8'));
        const excludes: string[] = Array.isArray(routesCfg.exclude) ? routesCfg.exclude : [];
        if (!excludes.includes('/assets/*') || !excludes.includes('/images/*')) {
            console.error('❌ [Anomaly: EdgeCache] public/_routes.json must exclude /assets/* and /images/*');
            errorCount++;
        }
    } catch {
        console.error('❌ [Anomaly: EdgeCache] Invalid JSON in public/_routes.json');
        errorCount++;
    }
}

const routeManifestPath = path.join(FUNCTIONS_DIR, '_route-manifest.ts');
if (!fs.existsSync(routeManifestPath)) {
    console.error('❌ [Anomaly: Edge404] functions/_route-manifest.ts missing');
    errorCount++;
}

for (const requiredHtml of ['artifacts.html', 'faqs.html', 'media-center.html', 'market-reports.html']) {
    if (!fs.existsSync(path.join(DIST_DIR, requiredHtml))) {
        console.error(`❌ [Anomaly: Expansion] Required prerendered page missing: dist/${requiredHtml}`);
        errorCount++;
    }
}
for (const subDir of ['artifacts', 'faqs', 'media-center', 'market-reports']) {
    const dirPath = path.join(DIST_DIR, subDir);
    const htmlFiles = fs.existsSync(dirPath) ? fs.readdirSync(dirPath).filter((f) => f.endsWith('.html')) : [];
    if (htmlFiles.length < 14) {
        console.error(`❌ [Anomaly: Expansion] Expected >= 14 prerendered HTML pages in dist/${subDir}/, found ${htmlFiles.length}`);
        errorCount++;
    }
}

const rawUrlAnchorRegex = /<a\b[^>]*>\s*https?:\/\/[^<\s]+\s*<\/a>/i;
walkAllFiles(SRC_DIR, (filepath) => {
    if (!/\.(tsx|jsx)$/i.test(filepath)) return;
    const txt = fs.readFileSync(filepath, 'utf8');
    const rel = path.relative(process.cwd(), filepath);
    if (rawUrlAnchorRegex.test(txt)) {
        console.error(`❌ [Anomaly: SEOLinkText] Raw URL used as clickable anchor text in ${rel}`);
        errorCount++;
    }
    if (/https:\/\/www\.google\.com\/search\?/i.test(txt)) {
        console.error(`❌ [Anomaly: SchemaSameAs] Noisy Google Search query URL found in ${rel}`);
        errorCount++;
    }
});

const heroDesktopPath = path.join(PUBLIC_DIR, 'hero-new.webp');
if (fs.existsSync(heroDesktopPath) && fs.statSync(heroDesktopPath).size > 85 * 1024) {
    console.error(`❌ [Anomaly: CWV] public/hero-new.webp exceeds 85 KB budget (${(fs.statSync(heroDesktopPath).size / 1024).toFixed(1)} KB)`);
    errorCount++;
}
const heroMobAvifPath = path.join(PUBLIC_DIR, 'hero-new-mobile.avif');
if (fs.existsSync(heroMobAvifPath) && fs.statSync(heroMobAvifPath).size > 12 * 1024) {
    console.error(`❌ [Anomaly: CWV] public/hero-new-mobile.avif exceeds 12 KB budget (${(fs.statSync(heroMobAvifPath).size / 1024).toFixed(1)} KB)`);
    errorCount++;
}

walkAllFiles(DIST_DIR, (filepath) => {
    if (!filepath.endsWith('.html')) return;
    const rel = path.relative(DIST_DIR, filepath);
    if (rel === 'template.html' || rel === 'app-shell.html' || rel.startsWith('google')) return;
    const html = fs.readFileSync(filepath, 'utf8');
    if (rel !== 'index.html') {
        const linkTags = html.match(/<link\b[^>]*>/gi) || [];
        for (const tag of linkTags) {
            if (/rel=["']preload["']/i.test(tag) && /\/hero-new(?:-mobile\.avif|\.webp)/i.test(tag)) {
                console.error(`❌ [Anomaly: CWV] Non-home route dist/${rel} retains unused homepage hero preload`);
                errorCount++;
                break;
            }
        }
    }
    const hasInlineCss = html.includes('<style data-inlined-css>');
    const cssIdx = html.search(/<link\b[^>]*rel=["']stylesheet["']/i);
    const modIdx = html.search(/<link\b[^>]*rel=["']modulepreload["']/i);
    if (modIdx !== -1 && !hasInlineCss && (cssIdx === -1 || cssIdx > modIdx)) {
        console.error(`❌ [Anomaly: CWV] dist/${rel} loads modulepreload JS before blocking stylesheet`);
        errorCount++;
    }
    if (/<main\b[^>]*>\s*<div[^>]*style=["'][^"']*opacity:\s*0\b/i.test(html)) {
        console.error(`❌ [Anomaly: CWV] dist/${rel} renders invisible opacity:0 main wrapper in SSR HTML`);
        errorCount++;
    }
    if ((rel.startsWith('media-center/') || rel.startsWith('market-reports/')) && /<main\b[\s\S]*?(?:<p>|<div[^>]*>)\s*###\s+[A-Za-z]/i.test(html)) {
        console.error(`❌ [Anomaly: MarkdownRender] dist/${rel} leaked unrendered ### Markdown inside SSR HTML`);
        errorCount++;
    }
    if (/\b(?:bg-surface|text-text-muted|border-strong|border-border-strong)\b/.test(html)) {
        console.error(`❌ [Anomaly: StyleContrast] Undefined legacy CSS utility class found in dist/${rel}`);
        errorCount++;
    }
    // Check Product Rich Result completeness whenever review/aggregateRating is present
    const ldMatches = [...html.matchAll(/<script\s+[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    for (const m of ldMatches) {
        try {
            const parsed = JSON.parse(m[1]);
            const items = Array.isArray(parsed) ? parsed : (parsed['@graph'] || [parsed]);
            for (const item of items) {
                if (item && item['@type'] === 'Product' && (item.aggregateRating || item.review)) {
                    if (!item.offers || !item.image) {
                        console.error(`❌ [Anomaly: RichResults] Product schema missing offers/image in dist/${rel}`);
                        errorCount++;
                    }
                    if (item.offers && item.offers['@type'] === 'AggregateOffer') {
                        if (item.offers.price !== undefined) {
                            console.error(`❌ [Anomaly: RichResults] AggregateOffer has invalid price property in dist/${rel}`);
                            errorCount++;
                        }
                        if (!item.offers.priceValidUntil) {
                            console.error(`❌ [Anomaly: RichResults] AggregateOffer missing priceValidUntil in dist/${rel}`);
                            errorCount++;
                        }
                    }
                }
            }
        } catch {
            // Skip malformed JSON-LD caught earlier in audit pass
        }
    }
});

// Verify every internal link inside dist/*.html resolves to a prerendered route or valid dynamic /search/ token
const distRouteSet = new Set<string>();
walkAllFiles(DIST_DIR, (filepath) => {
    if (!filepath.endsWith('.html')) return;
    const rel = path.relative(DIST_DIR, filepath);
    if (rel === 'index.html') distRouteSet.add('/');
    else if (rel.endsWith('/index.html')) distRouteSet.add('/' + rel.slice(0, -'/index.html'.length));
    else distRouteSet.add('/' + rel.slice(0, -'.html'.length));
});
const searchTokenRe = /(?:hinjewadi|marunji|wakad|punawale|tathawade|baner|balewadi|mahalunge|kasarsai|gahunje|pirangut|ravet|pcmc|pune|it-park|infotech|rajiv-gandhi|phase-1|phase-2|phase-3|infosys|wipro|tcs|cognizant|persistent|tech-mahindra|life-republic|kolte-patil|echoes|duet|atmos|aros|universe|canvas|qrious|24k-espada|espada|sound-of-soul|oro-avenue|i-towers|first-avenue|3rd-avenue|nora|arezo|villas|bhk|row-house|bungalow|villa|plot|duplex|penthouse|commercial|metro|ring-road|school|club|urban-park|expressway|megapolis|godrej|vtp|kohinoor|shapoorji|kasturi|rohan|pride-purple|lodha|sector|avenue|rera|price|floor-plan|brochure|possession|review|site-visit|sample-flat|nri|resale|rent|bhumkar|dange)/i;
const brokenHrefSamples = new Set<string>();
walkAllFiles(DIST_DIR, (filepath) => {
    if (!filepath.endsWith('.html')) return;
    const rel = path.relative(DIST_DIR, filepath);
    if (rel === 'template.html' || rel === 'app-shell.html' || rel.startsWith('google')) return;
    const html = fs.readFileSync(filepath, 'utf8');
    const hrefs = [...html.matchAll(/href=["'](\/[^"'#?]*)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
    for (const h of hrefs) {
        if (h.startsWith('/assets/') || h.startsWith('/api/') || /\.(png|jpg|jpeg|webp|avif|svg|ico|xml|json|txt|css|js|webmanifest|pdf)$/i.test(h)) continue;
        const norm = h.length > 1 ? h.replace(/\/+$/, '') : '/';
        if (norm.startsWith('/search/')) {
            const slug = norm.slice('/search/'.length);
            if (!slug || !searchTokenRe.test(slug)) {
                brokenHrefSamples.add(`${norm} (in dist/${rel})`);
            }
            continue;
        }
        if (!distRouteSet.has(norm)) {
            brokenHrefSamples.add(`${norm} (in dist/${rel})`);
        }
    }
});
if (brokenHrefSamples.size > 0) {
    console.error(`❌ [Anomaly: BrokenInternalLinks] ${brokenHrefSamples.size} broken internal link(s): ${Array.from(brokenHrefSamples).slice(0, 10).join(', ')}`);
    errorCount++;
}

// Verify Google security, anti-spam & privacy gates
const securityTxtPath = path.join(PUBLIC_DIR, '.well-known', 'security.txt');
if (!fs.existsSync(securityTxtPath)) {
    console.error('❌ [Anomaly: SecurityPolicy] Missing public/.well-known/security.txt');
    errorCount++;
}

const headersPath = path.join(PUBLIC_DIR, '_headers');
const middlewarePath = path.resolve(process.cwd(), 'functions', '_middleware.ts');
for (const [label, policyFilePath] of [['public/_headers', headersPath], ['functions/_middleware.ts', middlewarePath]] as const) {
    if (!fs.existsSync(policyFilePath)) {
        console.error(`❌ [Anomaly: SecurityHeaders] Missing ${label}`);
        errorCount++;
        continue;
    }
    const policyText = fs.readFileSync(policyFilePath, 'utf8');
    if (policyText.includes("'unsafe-eval'")) {
        console.error(`❌ [Anomaly: CSP] Forbidden 'unsafe-eval' found in ${label}`);
        errorCount++;
    }
    for (const requiredDirective of ["object-src 'none'", "base-uri 'self'", "frame-ancestors 'self'"]) {
        if (!policyText.includes(requiredDirective)) {
            console.error(`❌ [Anomaly: CSP] Missing ${requiredDirective} in ${label}`);
            errorCount++;
        }
    }
}

const siloSitemapPath = path.join(PUBLIC_DIR, 'sitemap-silos-1.xml');
if (fs.existsSync(siloSitemapPath)) {
    const siloXml = fs.readFileSync(siloSitemapPath, 'utf8');
    const siloLocCount = (siloXml.match(/<loc>/g) || []).length;
    if (siloLocCount === 0 || siloLocCount > 300) {
        console.error(`❌ [Anomaly: AntiSpam] public/sitemap-silos-1.xml <loc> count out of curated bounds: ${siloLocCount} (expected 1..300)`);
        errorCount++;
    }
} else {
    console.error('❌ [Anomaly: AntiSpam] Missing public/sitemap-silos-1.xml');
    errorCount++;
}

walkAllFiles(SRC_DIR, (filepath) => {
    if (!/\.(ts|tsx|js|jsx)$/.test(filepath)) return;
    const srcText = fs.readFileSync(filepath, 'utf8');
    if (/setItem\s*\(\s*['"]lr_leads_backup['"]/.test(srcText)) {
        console.error(`❌ [Anomaly: Privacy] Plaintext PII key lr_leads_backup persisted in src/${path.relative(SRC_DIR, filepath)}`);
        errorCount++;
    }
});

const rootIndexPath = path.resolve(process.cwd(), 'index.html');
if (fs.existsSync(rootIndexPath) && fs.readFileSync(rootIndexPath, 'utf8').includes('Chrome-Lighthouse')) {
    console.error('❌ [Anomaly: AntiCloaking] Chrome-Lighthouse User-Agent branching found in index.html');
    errorCount++;
}

const keywordEcoPath = path.join(SRC_DIR, 'components', 'seo', 'KeywordEcosystem.tsx');
if (fs.existsSync(keywordEcoPath)) {
    const ecoText = fs.readFileSync(keywordEcoPath, 'utf8');
    if (ecoText.includes('lr-eco-pill') || ecoText.includes('seoMatrix.base')) {
        console.error('❌ [Anomaly: AntiSpam] Keyword-stuffed lr-eco-pill or seoMatrix.base found in KeywordEcosystem.tsx');
        errorCount++;
    }
}

const editorialDistPath = path.join(DIST_DIR, 'editorial-policy.html');
if (!fs.existsSync(editorialDistPath)) {
    console.error('❌ [Anomaly: EEAT] Missing prerendered dist/editorial-policy.html');
    errorCount++;
}

const hyperLocalPath = path.join(SRC_DIR, 'pages', 'HyperLocalLanding.tsx');
if (fs.existsSync(hyperLocalPath) && fs.readFileSync(hyperLocalPath, 'utf8').includes('has spiked by 18%')) {
    console.error('❌ [Anomaly: AntiSpam] Generic location boilerplate found in HyperLocalLanding.tsx');
    errorCount++;
}

const homePagePath = path.join(SRC_DIR, 'pages', 'Home.tsx');
if (fs.existsSync(homePagePath) && fs.readFileSync(homePagePath, 'utf8').includes('11 distinct residential sectors')) {
    console.error('❌ [Anomaly: DataParity] Outdated "11 distinct residential sectors" copy found in Home.tsx');
    errorCount++;
}

const locationsDirPath = path.join(SRC_DIR, 'pages', 'LocationsDirectory.tsx');
if (fs.existsSync(locationsDirPath)) {
    const locDirText = fs.readFileSync(locationsDirPath, 'utf8');
    if (locDirText.includes('pSEOMatrix') || locDirText.includes('3,000+ configurations')) {
        console.error('❌ [Anomaly: AntiSpam] Doorway matrix permutation farm detected in LocationsDirectory.tsx');
        errorCount++;
    }
}

const puneStrategyPath = path.join(SRC_DIR, 'data', 'pune-real-estate-strategy.ts');
if (!fs.existsSync(puneStrategyPath)) {
    console.error('❌ [Anomaly: DataIntegrity] Missing src/data/pune-real-estate-strategy.ts');
    errorCount++;
}

// Verify 100% URL Parity across PRERENDERED_ROUTES, Sitemaps, RSS/Atom feeds, and zero orphan / zero dead internal links
const routeManifestSrc = fs.existsSync(path.resolve(process.cwd(), 'functions/_route-manifest.ts'))
    ? fs.readFileSync(path.resolve(process.cwd(), 'functions/_route-manifest.ts'), 'utf8')
    : '';
const manifestMatch = routeManifestSrc.match(/new Set<string>\((\[[\s\S]*?\])\)/);
if (manifestMatch) {
    const manifestRoutes: string[] = JSON.parse(manifestMatch[1]);
    const manifestSet = new Set(manifestRoutes);
    const sitemapSet = new Set<string>();
    for (const smFile of ['sitemap.xml', 'sitemap-silos-1.xml']) {
        const smPath = path.join(PUBLIC_DIR, smFile);
        if (fs.existsSync(smPath)) {
            const xml = fs.readFileSync(smPath, 'utf8');
            for (const m of xml.matchAll(/<loc>(https:\/\/life-republic\.in[^<]*)<\/loc>/g)) {
                if (!m[1].endsWith('.xml')) {
                    sitemapSet.add(m[1].replace('https://life-republic.in', '') || '/');
                }
            }
        }
    }
    for (const r of manifestRoutes) {
        if (!sitemapSet.has(r)) {
            console.error(`❌ [Anomaly: SitemapParity] Prerendered route missing from sitemaps: ${r}`);
            errorCount++;
        }
    }

    const feedPath = path.join(PUBLIC_DIR, 'feed.xml');
    if (fs.existsSync(feedPath)) {
        const feedXml = fs.readFileSync(feedPath, 'utf8');
        const feedLinks = new Set([...feedXml.matchAll(/<link>(https:\/\/life-republic\.in[^<]*)<\/link>/g)].map((m) => m[1].replace('https://life-republic.in', '') || '/'));
        for (const r of manifestRoutes) {
            if (!feedLinks.has(r)) {
                console.error(`❌ [Anomaly: FeedParity] Route missing from feed.xml/rss.xml: ${r}`);
                errorCount++;
            }
        }
    }

    const inboundMap = new Map<string, number>(manifestRoutes.map((r) => [r, 0]));
    walkDir(DIST_DIR, (filepath) => {
        const rel = path.relative(DIST_DIR, filepath);
        if (/^(404|thank-you|index-template)\.html$/i.test(rel) || rel.startsWith('server/')) return;
        const selfRoute = rel === 'index.html' ? '/' : `/${rel.replace(/\.html$/i, '')}`;
        const html = fs.readFileSync(filepath, 'utf8');
        const hrefs = [...html.matchAll(/<a\b[^>]*\bhref\s*=\s*(?:"(\/[^"#?]*)"|'(\/[^'#?]*)')/gi)].map((m) => (m[1] || m[2] || '/').replace(/\/+$/, '') || '/');
        for (const h of new Set(hrefs)) {
            if (h.startsWith('/assets/') || h.startsWith('/images/') || h.startsWith('/google') || /\.(pdf|xml|txt|json|png|jpg|webp|avif)$/i.test(h)) continue;
            if (!manifestSet.has(h)) {
                console.error(`❌ [Anomaly: DeadLink] Internal link points to unprerendered/404/410 URL "${h}" from ${selfRoute}`);
                errorCount++;
            } else if (h !== selfRoute) {
                inboundMap.set(h, (inboundMap.get(h) || 0) + 1);
            }
        }
    });
    for (const [r, count] of inboundMap.entries()) {
        if (count === 0) {
            console.error(`❌ [Anomaly: OrphanURL] Zero inbound HTML links across dist for ${r}`);
            errorCount++;
        }
    }
}

// Verify entry bundle & homepage do not synchronously import heavy document/motion vendors
const jsAssetsDir = path.join(DIST_DIR, 'assets', 'js');
if (fs.existsSync(jsAssetsDir)) {
    const entryJsFiles = fs.readdirSync(jsAssetsDir).filter((f) => /^index-.*\.js$/.test(f));
    for (const entryFile of entryJsFiles) {
        const entryCode = fs.readFileSync(path.join(jsAssetsDir, entryFile), 'utf8');
        const staticImports = entryCode.match(/\bfrom\s*["']([^"']+)["']|\bimport\s*["']([^"']+)["']/g) || [];
        if (staticImports.some((imp) => /vendor-docs|jspdf|vendor-framer/.test(imp))) {
            console.error(`❌ [Anomaly: CWVBundle] Entry bundle ${entryFile} synchronously imports heavy vendor chunk: ${staticImports.join(', ')}`);
            errorCount++;
        }
    }
}
const homeHtmlPath = path.join(DIST_DIR, 'index.html');
if (fs.existsSync(homeHtmlPath)) {
    const homeHtml = fs.readFileSync(homeHtmlPath, 'utf8');
    if (/vendor-docs|jspdf|vendor-framer/.test(homeHtml)) {
        console.error('❌ [Anomaly: CWVBundle] Homepage dist/index.html preloads or references vendor-docs/jspdf/vendor-framer');
        errorCount++;
    }
}

console.log(`\n📊 Sovereign Audit Summary:`);
console.log(`   Files Scanned: ${fileCount}`);
console.log(`   Anomalies Detected: ${errorCount}`);

if (errorCount > 0) {
    console.error('\n🚨 CRITICAL: Sovereign Auditor detected architectural anomalies. Build aborted to prevent deployment of broken state.');
    process.exit(1);
} else {
    console.log('\n✅ Sovereign Audit Passed: Zero anomalies detected. System is cleared for deployment.');
    process.exit(0);
}
