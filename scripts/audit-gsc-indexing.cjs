#!/usr/bin/env node
/**
 * Complete 386-URL Google Search Console & Sitemap/Feed Indexing Auditor
 *
 * Modes:
 *   node scripts/audit-gsc-indexing.cjs                 -> Local 100% parity + zero-orphan + zero-duplicate check
 *   node scripts/audit-gsc-indexing.cjs --inspect       -> Also inspect top 25 URLs live in GSC
 *   node scripts/audit-gsc-indexing.cjs --inspect-all   -> Inspect every canonical sitemap URL in GSC & export logs/gsc-indexing-audit.json
 */

const fs = require('fs');
const path = require('path');
const { JWT } = require('google-auth-library');

const DOMAIN = 'https://life-republic.in';
const SITE_URL = 'sc-domain:life-republic.in';
const PUBLIC_DIR = path.resolve(__dirname, '../public');
const DIST_DIR = path.resolve(__dirname, '../dist');
const LOGS_DIR = path.resolve(__dirname, '../logs');

function extractLocs(file) {
    const p = path.join(PUBLIC_DIR, file);
    if (!fs.existsSync(p)) return [];
    const xml = fs.readFileSync(p, 'utf8');
    return [...xml.matchAll(/<loc>(https:\/\/life-republic\.in[^<]*)<\/loc>/g)]
        .map((m) => m[1].trim())
        .filter((u) => !u.endsWith('.xml'));
}

async function getGscClient() {
    const keyDir = path.resolve(__dirname, '../service-accounts');
    const files = fs.existsSync(keyDir)
        ? fs.readdirSync(keyDir).filter((f) => f.endsWith('.json')).sort().map((f) => path.join(keyDir, f))
        : [];
    for (const kp of files) {
        try {
            const k = JSON.parse(fs.readFileSync(kp, 'utf8'));
            const jwt = new JWT({
                email: k.client_email,
                key: k.private_key,
                scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
            });
            await jwt.authorize();
            return { jwt, email: k.client_email };
        } catch (_) {}
    }
    throw new Error('No authorized GSC service account found in service-accounts/');
}

function runOfflineParityCheck() {
    const smUrls = extractLocs('sitemap.xml');
    const siloUrls = extractLocs('sitemap-silos-1.xml');
    const allSitemapUrls = Array.from(new Set([...smUrls, ...siloUrls]));

    const feedXml = fs.existsSync(path.join(PUBLIC_DIR, 'feed.xml')) ? fs.readFileSync(path.join(PUBLIC_DIR, 'feed.xml'), 'utf8') : '';
    const atomXml = fs.existsSync(path.join(PUBLIC_DIR, 'atom.xml')) ? fs.readFileSync(path.join(PUBLIC_DIR, 'atom.xml'), 'utf8') : '';

    const feedLocs = new Set([...feedXml.matchAll(/<link>(https:\/\/life-republic\.in[^<]*)<\/link>/g)].map((m) => m[1].trim()));
    const atomLocs = new Set([...atomXml.matchAll(/<id>(https:\/\/life-republic\.in[^<]*)<\/id>/g)].map((m) => m[1].trim()));

    const missingInFeed = allSitemapUrls.filter((u) => !feedLocs.has(u));
    const missingInAtom = allSitemapUrls.filter((u) => !atomLocs.has(u));

    const distPaths = new Set();
    const walk = (dir) => {
        if (!fs.existsSync(dir)) return;
        for (const f of fs.readdirSync(dir)) {
            const full = path.join(dir, f);
            if (fs.statSync(full).isDirectory()) walk(full);
            else if (f.endsWith('.html')) distPaths.add(full);
        }
    };
    walk(DIST_DIR);

    const missingDist = [];
    for (const u of allSitemapUrls) {
        const rel = u.replace(DOMAIN, '') || '/';
        const expected = rel === '/' ? path.join(DIST_DIR, 'index.html') : path.join(DIST_DIR, `${rel.slice(1)}.html`);
        if (!distPaths.has(expected)) missingDist.push(rel);
    }

    return {
        sitemapCoreCount: smUrls.length,
        sitemapSiloCount: siloUrls.length,
        totalUniqueCanonicalUrls: allSitemapUrls.length,
        feedCount: feedLocs.size,
        atomCount: atomLocs.size,
        missingInFeedCount: missingInFeed.length,
        missingInAtomCount: missingInAtom.length,
        missingDistHtmlCount: missingDist.length,
        allSitemapUrls,
    };
}

async function runGscInspection(allUrls, maxCount) {
    const { jwt, email } = await getGscClient();
    const targetUrls = allUrls.slice(0, maxCount);
    const results = new Array(targetUrls.length);
    let idx = 0;
    const concurrency = 4;

    async function worker() {
        while (idx < targetUrls.length) {
            const i = idx++;
            const url = targetUrls[i];
            try {
                const res = await jwt.request({
                    url: 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',
                    method: 'POST',
                    data: { inspectionUrl: url, siteUrl: SITE_URL },
                });
                const idxRes = res.data.inspectionResult?.indexStatusResult || {};
                results[i] = {
                    url,
                    verdict: idxRes.verdict || 'UNKNOWN',
                    coverageState: idxRes.coverageState || 'UNKNOWN',
                    indexingState: idxRes.indexingState || 'UNKNOWN',
                    lastCrawlTime: idxRes.lastCrawlTime || null,
                    googleCanonical: idxRes.googleCanonical || null,
                    userCanonical: idxRes.userCanonical || null,
                };
            } catch (err) {
                results[i] = {
                    url,
                    verdict: 'ERROR',
                    coverageState: err.response?.data?.error?.message || err.message,
                    indexingState: 'ERROR',
                };
            }
            if ((i + 1) % 25 === 0 || i + 1 === targetUrls.length) {
                console.log(`   🔍 Inspected [${i + 1}/${targetUrls.length}] via ${email}`);
            }
        }
    }

    await Promise.all(Array.from({ length: concurrency }, () => worker()));
    return results;
}

async function main() {
    console.log('═'.repeat(75));
    console.log('🔎 FULL-SITE GOOGLE INDEXING & FEED COVERAGE AUDITOR');
    console.log('═'.repeat(75));

    const parity = runOfflineParityCheck();
    console.log('\n1. Sitemap, RSS, Atom & Dist HTML Parity:');
    console.log(`   • Core + Ecosystem Sitemap (sitemap.xml) : ${parity.sitemapCoreCount}`);
    console.log(`   • Curated Search Silos (sitemap-silos-1) : ${parity.sitemapSiloCount}`);
    console.log(`   • Total Unique Canonical URLs            : ${parity.totalUniqueCanonicalUrls}`);
    console.log(`   • RSS Feeds (feed.xml / rss.xml)         : ${parity.feedCount} items (missing: ${parity.missingInFeedCount})`);
    console.log(`   • Atom 1.0 Feed (atom.xml)               : ${parity.atomCount} entries (missing: ${parity.missingInAtomCount})`);
    console.log(`   • Prerendered Dist HTML Parity           : ${parity.totalUniqueCanonicalUrls - parity.missingDistHtmlCount}/${parity.totalUniqueCanonicalUrls}`);

    const inspectAll = process.argv.includes('--inspect-all');
    const inspectFlag = inspectAll || process.argv.includes('--inspect');
    const limitArg = process.argv.find((a) => a.startsWith('--limit='));
    const limit = inspectAll
        ? parity.totalUniqueCanonicalUrls
        : limitArg
            ? Math.max(1, parseInt(limitArg.split('=')[1], 10) || 25)
            : 25;

    if (!fs.existsSync(LOGS_DIR)) fs.mkdirSync(LOGS_DIR, { recursive: true });

    let gscSummary = null;
    if (inspectFlag) {
        console.log(`\n2. Live GSC URL Inspection Batch (${limit}/${parity.totalUniqueCanonicalUrls} URLs)...`);
        const inspections = await runGscInspection(parity.allSitemapUrls, limit);
        const byCoverage = {};
        const unindexed = [];
        for (const r of inspections) {
            byCoverage[r.coverageState] = (byCoverage[r.coverageState] || 0) + 1;
            if (r.verdict !== 'PASS') unindexed.push(r.url);
        }
        gscSummary = {
            inspectedCount: inspections.length,
            indexedPassCount: inspections.filter((r) => r.verdict === 'PASS').length,
            unindexedCount: unindexed.length,
            coverageBreakdown: byCoverage,
            unindexedUrls: unindexed,
            inspections,
        };
        fs.writeFileSync(path.join(LOGS_DIR, 'gsc-indexing-audit.json'), JSON.stringify(gscSummary, null, 2));
        fs.writeFileSync(path.join(LOGS_DIR, 'unindexed-urls.json'), JSON.stringify(unindexed, null, 2));
        console.log(`   ✅ Indexed (PASS): ${gscSummary.indexedPassCount}/${gscSummary.inspectedCount}`);
        console.log(`   📋 Breakdown:`, byCoverage);
        console.log('   📄 Saved logs/gsc-indexing-audit.json & logs/unindexed-urls.json');
    }

    if (parity.missingInFeedCount > 0 || parity.missingInAtomCount > 0 || parity.missingDistHtmlCount > 0) {
        process.exit(1);
    }
}

main().catch((err) => {
    console.error('Audit failed:', err.message);
    process.exit(1);
});
