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

const titleRegex = /<title>(.*?)<\/title>/gi;
const descRegex = /<meta name="description" content="(.*?)"/gi;
const canonicalRegex = /<link rel="canonical" href="(.*?)"/gi;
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
        // Verify JSON validity and ensure zero duplicate AggregateRatings per entity @id
        const aggIds = new Set<string>();
        for (const s of schemas) {
            try {
                const parsed = JSON.parse(s[1]);
                const items = Array.isArray(parsed) ? parsed : parsed['@graph'] || [parsed];
                for (const item of items) {
                    if (item && item.aggregateRating) {
                        const key = item['@id'] || item.name || item['@type'] || 'default';
                        if (aggIds.has(key)) {
                            console.error(`❌ [Anomaly: RichResults] Duplicate AggregateRating for "${key}" in ${relativePath}`);
                            errorCount++;
                        }
                        aggIds.add(key);
                    }
                }
            } catch (e: any) {
                console.error(`❌ [Anomaly: SEO] Malformed JSON-LD in ${relativePath}: ${e.message}`);
                errorCount++;
            }
        }
    }

    if (content.includes('noindex')) {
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

    // Audit every rendered <img> in dist HTML for descriptive alt attributes
    const imgTags = [...content.matchAll(imgTagRegex)];
    for (const match of imgTags) {
        const tag = match[0];
        const altMatch = tag.match(imgAltExtractRegex);
        const altVal = (altMatch?.[1] ?? altMatch?.[2] ?? '').trim();
        if (!altMatch || altVal.length < 10 || genericAlts.has(altVal.toLowerCase())) {
            console.error(`❌ [Anomaly: ImageAlt] Missing, empty, or generic img alt="${altVal}" in ${relativePath}`);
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

    const jsxImgs = extractJsxImgTags(txt);
    for (const tag of jsxImgs) {
        if (!/\balt\s*=/.test(tag) || jsxEmptyAltRegex.test(tag)) {
            console.error(`❌ [Anomaly: SourceImageAlt] <img> missing non-empty alt prop in ${rel}`);
            errorCount++;
        }
    }
});

// Audit built bundle (dist), public/, and index.html for zero PropSmart / private Gmail exposure
for (const dir of [DIST_DIR, PUBLIC_DIR]) {
    walkAllFiles(dir, (filepath) => {
        if (!/\.(js|mjs|cjs|html|json|xml|txt|css|svg)$/i.test(filepath)) return;
        const txt = fs.readFileSync(filepath, 'utf8');
        if (sensitiveLeakRegex.test(txt)) {
            console.error(`❌ [Anomaly: Privacy] Restricted identifier exposed in artifact: ${path.relative(process.cwd(), filepath)}`);
            errorCount++;
        }
    });
}
if (fs.existsSync('index.html') && sensitiveLeakRegex.test(fs.readFileSync('index.html', 'utf8'))) {
    console.error('❌ [Anomaly: Privacy] Restricted identifier exposed in index.html');
    errorCount++;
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
