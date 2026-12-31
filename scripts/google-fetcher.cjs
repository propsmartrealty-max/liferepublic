#!/usr/bin/env node
/**
 * Enterprise Google Fetcher, GSC URL Inspector & Crawler Parity Auditor
 * Usage:
 *   node scripts/google-fetcher.cjs         -> Run live Googlebot/Gemini/Lighthouse fetch audit + GSC URL Inspection
 *   node scripts/google-fetcher.cjs --sync  -> Also push active sitemaps & priority URLs to GSC / Indexing API / IndexNow
 */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { JWT } = require('google-auth-library');

const DOMAIN = 'https://life-republic.in';
const SITE_URL = 'sc-domain:life-republic.in';
const REPORT_FILE = path.resolve(__dirname, '../logs/google-fetcher-report.json');
fs.mkdirSync(path.dirname(REPORT_FILE), { recursive: true });

const GOOGLEBOT_MOBILE_UA =
    'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';
const GOOGLE_EXTENDED_UA = 'Google-Extended/1.0 (+https://life-republic.in)';

const PARITY_PATHS = [
    '/',
    '/kolte-patil-projects-pune',
    '/pune-real-estate-infrastructure',
    '/2-bhk-flats-in-pune',
    '/3-bhk-flats-in-pune',
    '/4-bhk-flats-in-pune',
    '/2-bhk-flats-in-hinjewadi',
    '/projects/kolte-patil-life-republic-echoes-new-launch-2-2-5-bhk-hinjewadi',
    '/projects/kolte-patil-life-republic-canvas-luxury-3-4-bhk-flats-hinjewadi',
    '/projects/kolte-patil-life-republic-duet-premium-2-bhk-flats-hinjewadi',
    '/locations-directory',
    '/testimonials',
    '/life-republic-sales-office-hinjewadi',
];

const MACHINE_ENDPOINTS = [
    { path: '/.well-known/ard.json', expectStatus: 200, type: 'application/json' },
    { path: '/.well-known/ai-catalog.json', expectStatus: 200, type: 'application/json' },
    { path: '/.well-known/agent-card.json', expectStatus: 200, type: 'application/json' },
    { path: '/api/mcp', expectStatus: 200, type: 'application/json' },
    { path: '/api/google-fetcher', expectStatus: 200, type: 'application/json' },
    { path: '/llms.txt', expectStatus: 200, type: 'text/' },
    { path: '/township-knowledge.json', expectStatus: 200, type: 'application/json' },
    { path: '/sitemap-index.xml', expectStatus: 200, type: 'xml' },
    { path: '/search/best-commercial-shops-in-marunji-universe', expectStatus: 410, type: 'text/html' },
];

async function getGscClient() {
    const keyDir = path.resolve(__dirname, '../service-accounts');
    const candidateFiles = [];
    if (fs.existsSync(keyDir)) {
        candidateFiles.push(...fs.readdirSync(keyDir).filter((f) => f.endsWith('.json')).map((f) => path.join(keyDir, f)));
    }
    candidateFiles.push(path.resolve(__dirname, '../service-account.json'));
    for (const file of candidateFiles) {
        if (!fs.existsSync(file)) continue;
        try {
            const creds = JSON.parse(fs.readFileSync(file, 'utf8'));
            if (!creds.client_email || !creds.private_key) continue;
            const jwt = new JWT({
                email: creds.client_email,
                key: creds.private_key,
                scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
            });
            await jwt.authorize();
            return jwt;
        } catch {
            // Try next account
        }
    }
    return null;
}

async function fetchGoogleIpRangesSummary() {
    const feeds = [
        'https://developers.google.com/static/crawling/ipranges/common-crawlers.json',
        'https://developers.google.com/static/crawling/ipranges/special-crawlers.json',
        'https://developers.google.com/static/crawling/ipranges/user-triggered-fetchers.json',
        'https://developers.google.com/static/crawling/ipranges/user-triggered-fetchers-google.json',
    ];
    const results = [];
    for (const feed of feeds) {
        try {
            const res = await fetch(feed, { signal: AbortSignal.timeout(6000) });
            if (!res.ok) continue;
            const data = await res.json();
            results.push({
                feed: path.basename(feed),
                creationTime: data.creationTime,
                prefixes: Array.isArray(data.prefixes) ? data.prefixes.length : 0,
            });
        } catch {
            results.push({ feed: path.basename(feed), error: 'timeout' });
        }
    }
    return results;
}

async function auditHtmlPath(routePath) {
    const url = `${DOMAIN}${routePath}`;
    const start = Date.now();
    const res = await fetch(url, {
        headers: { 'User-Agent': GOOGLEBOT_MOBILE_UA },
        redirect: 'manual',
        signal: AbortSignal.timeout(9000),
    });
    const ttfbMs = Date.now() - start;
    const html = res.status === 200 ? await res.text() : '';
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const canonicalMatch =
        html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i) ||
        html.match(/<link[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["'][^>]*>/i);
    const hreflangOk = /rel=["']alternate["'][^>]*hreflang=["']en-IN["']/i.test(html);
    const schemas = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    let jsonLdValid = schemas.length > 0;
    for (const s of schemas) {
        try {
            JSON.parse(s[1]);
        } catch {
            jsonLdValid = false;
        }
    }
    const expectedCanonical = `${DOMAIN}${routePath === '/' ? '/' : routePath}`;
    const canonicalOk = (canonicalMatch?.[1] || '') === expectedCanonical;
    const etag = res.headers.get('etag');
    let conditional304 = false;
    if (etag) {
        const res304 = await fetch(url, {
            headers: { 'User-Agent': GOOGLEBOT_MOBILE_UA, 'If-None-Match': etag },
            redirect: 'manual',
            signal: AbortSignal.timeout(6000),
        });
        conditional304 = res304.status === 304;
    }

    return {
        path: routePath,
        status: res.status,
        ttfbMs,
        edgeCache: res.headers.get('x-edge-cache'),
        crawlerClass: res.headers.get('x-google-crawler-class'),
        xRobotsTag: res.headers.get('x-robots-tag'),
        etagPresent: Boolean(etag),
        conditional304,
        title: titleMatch?.[1]?.trim() || null,
        canonicalOk,
        hreflangOk,
        jsonLdCount: schemas.length,
        jsonLdValid,
        passed: res.status === 200 && canonicalOk && hreflangOk && jsonLdValid,
    };
}

async function runScript(relPath, args = []) {
    return new Promise((resolve) => {
        const proc = spawn('node', [path.resolve(__dirname, relPath), ...args], {
            cwd: path.resolve(__dirname, '..'),
            stdio: 'inherit',
        });
        proc.on('close', (code) => resolve(code ?? 0));
    });
}

async function main() {
    console.log('═'.repeat(75));
    console.log('🛰️  ENTERPRISE GOOGLE FETCHER & CRAWL PARITY ENGINE');
    console.log('═'.repeat(75));

    const ipFeeds = await fetchGoogleIpRangesSummary();
    console.log('\n1. Official Google IP Range Feeds:');
    for (const f of ipFeeds) {
        console.log(`   • ${f.feed}: ${f.prefixes || 0} prefixes (updated ${f.creationTime || f.error})`);
    }

    console.log('\n2. Googlebot-Mobile Live Fetch & Conditional 304 Parity Check:');
    const htmlResults = [];
    for (const p of PARITY_PATHS) {
        const r = await auditHtmlPath(p);
        htmlResults.push(r);
        console.log(
            `   ${r.passed ? '✅' : '❌'} ${r.status} | ${String(r.ttfbMs).padStart(4)}ms | cache=${r.edgeCache || '-'} | 304=${r.conditional304} | LD=${r.jsonLdCount} | ${p}`
        );
    }

    console.log('\n3. Machine Discovery, ARD, MCP, AI Endpoints & 410 Crawl-Budget Gate:');
    const machineResults = [];
    for (const ep of MACHINE_ENDPOINTS) {
        const res = await fetch(`${DOMAIN}${ep.path}`, {
            headers: { 'User-Agent': GOOGLE_EXTENDED_UA },
            redirect: 'manual',
            signal: AbortSignal.timeout(8000),
        });
        const okStatus = res.status === ep.expectStatus;
        const ctype = res.headers.get('content-type') || '';
        const okType = ctype.includes(ep.type);
        const passed = okStatus && okType;
        machineResults.push({ path: ep.path, status: res.status, expect: ep.expectStatus, contentType: ctype, passed });
        console.log(`   ${passed ? '✅' : '❌'} ${res.status} (${ctype.split(';')[0]}) ${ep.path}`);
    }

    console.log('\n4. Live Google Search Console URL Inspection Sample:');
    const gscResults = [];
    const gsc = await getGscClient();
    if (gsc) {
        for (const u of [
            `${DOMAIN}/`,
            `${DOMAIN}/kolte-patil-projects-pune`,
            `${DOMAIN}/pune-real-estate-infrastructure`,
            `${DOMAIN}/testimonials`,
            `${DOMAIN}/projects/kolte-patil-life-republic-echoes-new-launch-2-2-5-bhk-hinjewadi`,
        ]) {
            try {
                const r = await gsc.request({
                    url: 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',
                    method: 'POST',
                    data: { inspectionUrl: u, siteUrl: SITE_URL, languageCode: 'en-US' },
                });
                const idx = r.data?.inspectionResult?.indexStatusResult || {};
                const rich = r.data?.inspectionResult?.richResultsResult || {};
                const summary = {
                    url: u,
                    verdict: idx.verdict,
                    coverageState: idx.coverageState,
                    lastCrawlTime: idx.lastCrawlTime,
                    canonicalMatch: idx.googleCanonical === idx.userCanonical,
                    richVerdict: rich.verdict,
                };
                gscResults.push(summary);
                console.log(
                    `   • ${summary.verdict} (${summary.coverageState}) | rich=${summary.richVerdict || '-'} | canonicalMatch=${summary.canonicalMatch} | ${u}`
                );
            } catch (err) {
                console.log(`   ⚠️ Inspection skipped for ${u}: ${err.message}`);
            }
        }
    } else {
        console.log('   ⚠️ GSC service account unavailable in current runtime.');
    }

    const report = {
        generatedAt: new Date().toISOString(),
        ipFeeds,
        htmlPassed: htmlResults.filter((x) => x.passed).length,
        htmlTotal: htmlResults.length,
        machinePassed: machineResults.filter((x) => x.passed).length,
        machineTotal: machineResults.length,
        htmlResults,
        machineResults,
        gscResults,
    };
    fs.writeFileSync(REPORT_FILE, `${JSON.stringify(report, null, 2)}\n`);
    console.log(`\n📄 Saved report -> ${path.relative(process.cwd(), REPORT_FILE)}`);

    if (process.argv.includes('--sync')) {
        console.log('\n5. Executing GSC Sitemap Sync + Priority Indexing + IndexNow Broadcast...');
        await runScript('gsc-sync.cjs');
        await runScript('google-index.cjs', ['--refresh-core']);
        await runScript('indexnow.cjs');
    }
}

main().catch((err) => {
    console.error('Enterprise Google Fetcher failed:', err.message);
    process.exit(1);
});
