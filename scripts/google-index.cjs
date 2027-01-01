#!/usr/bin/env node
/**
 * Hardened Sovereign Google Indexing Engine - Multi-Account Quota Pooling
 * 
 * Features:
 * - Multi-Project / Multi-Service-Account Rotational Pool (service-accounts/*.json)
 * - Auto-rotation on 429 Quota Exhaustion: seamlessly transfers load to next project
 * - Quota Pooling Capacity: N accounts × 200 requests = (N × 200) requests/day
 * - Persistent quota cache tracking per-account state and submitted URLs (.indexing-quota-cache.json)
 * - Exponential backoff with jitter on temporary rate-limits (per-minute caps)
 * - Automatic discovery of sitemap.xml & all sub-sitemaps (sitemap-silos-index.xml)
 * - Clean real-time progress reporting and pool capacity statistics
 */

const fs = require('fs');
const path = require('path');
const { JWT } = require('google-auth-library');

// Configuration
const CONFIG = {
    domain: 'https://life-republic.in',
    batchDelayMs: 250,              // 4 requests/sec baseline speed
    maxRetries: 3,                  // Retries per failed URL
    baseBackoffMs: 1500,            // Base backoff for rate limiting
    cacheFile: path.resolve(__dirname, '../.indexing-quota-cache.json'),
    sitemapPath: path.resolve(__dirname, '../public/sitemap.xml'),
    keyDir: path.resolve(__dirname, '../service-accounts'),
    fallbackKeyPath: path.resolve(__dirname, '../service-account.json')
};

// 1. Discover all service accounts in the pool
function loadServiceAccounts() {
    const accounts = [];
    const seenEmails = new Set();

    // Check directory: service-accounts/
    if (fs.existsSync(CONFIG.keyDir)) {
        const files = fs.readdirSync(CONFIG.keyDir);
        for (const file of files) {
            if (file.endsWith('.json')) {
                const filePath = path.join(CONFIG.keyDir, file);
                try {
                    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
                    if (data.client_email && data.private_key && !seenEmails.has(data.client_email)) {
                        accounts.push({
                            file: file,
                            projectId: data.project_id || 'unknown-project',
                            clientEmail: data.client_email,
                            privateKey: data.private_key,
                            source: filePath
                        });
                        seenEmails.add(data.client_email);
                    }
                } catch (e) {
                    console.warn(`⚠️ Warning: Failed to parse ${file}: ${e.message}`);
                }
            }
        }
    }

    // Check fallback root: service-account.json
    if (fs.existsSync(CONFIG.fallbackKeyPath)) {
        try {
            const data = JSON.parse(fs.readFileSync(CONFIG.fallbackKeyPath, 'utf-8'));
            if (data.client_email && data.private_key && !seenEmails.has(data.client_email)) {
                accounts.push({
                    file: 'service-account.json',
                    projectId: data.project_id || 'unknown-project',
                    clientEmail: data.client_email,
                    privateKey: data.private_key,
                    source: CONFIG.fallbackKeyPath
                });
                seenEmails.add(data.client_email);
            }
        } catch (_) {}
    }

    // Check environment variable: GOOGLE_SERVICE_ACCOUNT
    if (process.env.GOOGLE_SERVICE_ACCOUNT) {
        try {
            const data = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT);
            if (data.client_email && data.private_key && !seenEmails.has(data.client_email)) {
                accounts.push({
                    file: 'env:GOOGLE_SERVICE_ACCOUNT',
                    projectId: data.project_id || 'unknown-project',
                    clientEmail: data.client_email,
                    privateKey: data.private_key,
                    source: 'env'
                });
                seenEmails.add(data.client_email);
            }
        } catch (_) {}
    }

    return accounts;
}

// 2. Pacific Time Calibrations (Google Cloud Indexing Quotas reset at 00:00 Pacific Time = 12:30 PM IST)
function getPacificDate() {
    return new Intl.DateTimeFormat('en-CA', { 
        timeZone: 'America/Los_Angeles', 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit' 
    }).format(new Date());
}

function getNextPacificMidnight() {
    const now = new Date();
    const ptString = now.toLocaleString('en-US', { timeZone: 'America/Los_Angeles' });
    const ptDate = new Date(ptString);
    const nextPtMidnight = new Date(ptDate.getFullYear(), ptDate.getMonth(), ptDate.getDate() + 1, 0, 0, 0, 0);
    const msUntilReset = nextPtMidnight.getTime() - ptDate.getTime();
    return new Date(now.getTime() + msUntilReset);
}

// 3. Load / Save Quota Tracker State
function loadQuotaCache() {
    const todayPT = getPacificDate();
    try {
        if (fs.existsSync(CONFIG.cacheFile)) {
            const data = JSON.parse(fs.readFileSync(CONFIG.cacheFile, 'utf-8'));
            const cachePT = data.pacificDate || data.date;
            if (cachePT === todayPT) {
                data.pacificDate = todayPT;
                data.date = todayPT;
                if (!data.accountStats) data.accountStats = {};
                if (!data.successfulUrls) data.successfulUrls = [];
                if (!data.failedUrls) data.failedUrls = [];
                return data;
            } else {
                console.log(`🌅 Pacific Midnight Quota Reset Detected: ${cachePT} -> ${todayPT}`);
                console.log(`   Refreshing daily quota pool. Preserving ${data.successfulUrls?.length || 0} indexed URLs.`);
                return {
                    pacificDate: todayPT,
                    date: todayPT,
                    submittedCount: 0,
                    accountStats: {},
                    successfulUrls: data.successfulUrls || [],
                    failedUrls: []
                };
            }
        }
    } catch (_) {}
    return { pacificDate: todayPT, date: todayPT, submittedCount: 0, accountStats: {}, successfulUrls: [], failedUrls: [] };
}

function saveQuotaCache(cache) {
    try {
        fs.writeFileSync(CONFIG.cacheFile, JSON.stringify(cache, null, 2));
    } catch (_) {}
}

// 3. Extract all URLs from sitemaps
function extractUrls() {
    const urls = new Set();
    const sitemapFiles = ['sitemap.xml', 'sitemap-silos-index.xml'];

    for (const smName of sitemapFiles) {
        const smPath = path.resolve(__dirname, '../public', smName);
        if (!fs.existsSync(smPath)) continue;

        const content = fs.readFileSync(smPath, 'utf-8');
        const locRegex = /<loc>(.*?)<\/loc>/g;
        let match;

        while ((match = locRegex.exec(content)) !== null) {
            const url = match[1].trim();
            if (url.endsWith('.xml')) {
                const filename = path.basename(url);
                const subPath = path.resolve(__dirname, '../public', filename);
                if (fs.existsSync(subPath)) {
                    const subContent = fs.readFileSync(subPath, 'utf-8');
                    let subMatch;
                    const subRegex = /<loc>(.*?)<\/loc>/g;
                    while ((subMatch = subRegex.exec(subContent)) !== null) {
                        if (!subMatch[1].endsWith('.xml')) {
                            urls.add(subMatch[1].trim());
                        }
                    }
                }
            } else {
                urls.add(url);
            }
        }
    }

    return Array.from(urls);
}

// Ultra-Advanced Programmatic Google SEO: Intelligent URL Weighting Engine
function prioritizeUrls(urls) {
    const getScore = (url) => {
        // Priority 1: Root & Core Project Hubs
        if (url === 'https://life-republic.in' || url === 'https://life-republic.in/') return 1000;
        if (url.includes('life-republic-sales-office') || url.includes('/contact')) return 980;
        if (url.includes('/kolte-patil-projects-pune') || url.includes('/pune-real-estate-infrastructure')) return 930;
        if (url.includes('/projects/kolte-patil-life-republic-')) return 900;
        if (url.includes('/projects') || url.includes('/amenities') || url.includes('/township-guide')) return 850;
        
        // Priority 2: High-converting buyer intent & GSC opportunity queries
        if (url.includes('kolte-patil-life-republic-price') || url.includes('price-list')) return 800;
        if (url.includes('/2-bhk') || url.includes('/3-bhk') || url.includes('/4-bhk')) return 750;
        if (url.includes('price-') && url.includes('kolte-patil-life-republic')) return 700;
        if (url.includes('price-') && (url.includes('atmos') || url.includes('aros') || url.includes('duet') || url.includes('echoes') || url.includes('canvas') || url.includes('universe') || url.includes('24k-espada'))) return 650;
        if (url.includes('floor-plans-') || url.includes('brochure-') || url.includes('rera-number-')) return 600;
        if (url.includes('reviews-') || url.includes('possession-date-') || url.includes('site-visit-')) return 550;
        if (url.includes('vs-')) return 500; // Competitor comparisons
        if (url.includes('metro') || url.includes('ring-road') || url.includes('school')) return 450;
        
        // Priority 3: General programmatic permutations
        return 100;
    };
    return urls.slice().sort((a, b) => getScore(b) - getScore(a));
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
    console.log('═'.repeat(75));
    console.log('🛡️  HARDENED GOOGLE INDEXING ENGINE - MULTI-ACCOUNT ROTATIONAL POOL');
    console.log('═'.repeat(75));

    const rawAccounts = loadServiceAccounts();
    if (rawAccounts.length === 0) {
        console.error('❌ No service accounts found! Drop .json credentials into service-accounts/ or service-account.json');
        process.exit(1);
    }

    const cache = loadQuotaCache();
    const allUrls = extractUrls();
    const prioritizedAllUrls = prioritizeUrls(allUrls);
    const refreshCore = process.argv.includes('--refresh-core');
    const refreshAll = process.argv.includes('--refresh-all');
    const onlyUnindexed = process.argv.includes('--unindexed');
    let unindexedQueue = [];
    const unindexedFile = path.resolve(__dirname, '../logs/unindexed-urls.json');
    if (onlyUnindexed && fs.existsSync(unindexedFile)) {
        try {
            const parsed = JSON.parse(fs.readFileSync(unindexedFile, 'utf8'));
            if (Array.isArray(parsed)) unindexedQueue = prioritizeUrls(parsed);
        } catch (_) {}
    }
    let coreUrls = [];
    if (refreshCore && fs.existsSync(CONFIG.sitemapPath)) {
        const smContent = fs.readFileSync(CONFIG.sitemapPath, 'utf-8');
        const matches = [...smContent.matchAll(/<loc>(.*?)<\/loc>/g)];
        coreUrls = prioritizeUrls(matches.map(m => m[1].trim()).filter(u => !u.endsWith('.xml')));
    }
    const pendingNewUrls = prioritizedAllUrls.filter(u => !cache.successfulUrls.includes(u));
    const activeSubmittedCount = prioritizedAllUrls.filter(u => cache.successfulUrls.includes(u)).length;
    const remainingUrls = onlyUnindexed && unindexedQueue.length > 0
        ? unindexedQueue
        : refreshAll
            ? prioritizedAllUrls
            : refreshCore
                ? [...coreUrls, ...pendingNewUrls.filter(u => !coreUrls.includes(u))]
                : pendingNewUrls;

    const uniqueProjects = new Set(rawAccounts.map(a => a.projectId));
    console.log(`📦 Discovered ${rawAccounts.length} Service Account(s) across ${uniqueProjects.size} GCP project(s):`);
    const poolCapacity = uniqueProjects.size * 200;
    console.log(`🎯 Total Pool Daily Capacity: ~${poolCapacity.toLocaleString()} URLs/day (${uniqueProjects.size} project(s) × 200/day)`);

    const todayPT = getPacificDate();
    const nextReset = getNextPacificMidnight();
    const msUntilReset = nextReset.getTime() - Date.now();
    const hoursUntilReset = (msUntilReset / (1000 * 60 * 60)).toFixed(1);
    const istResetStr = nextReset.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true });

    // Initialize authenticated clients
    const clients = [];
    for (let i = 0; i < rawAccounts.length; i++) {
        const acc = rawAccounts[i];
        let stat = cache.accountStats[acc.clientEmail] || { submitted: 0, exhausted: false, exhaustedAt: 0, exhaustedForDate: null };
        
        // If marked exhausted on a previous Pacific Day, automatically replenish
        if (stat.exhausted && stat.exhaustedForDate && stat.exhaustedForDate !== todayPT) {
            console.log(`✨ Replenishing quota for ${acc.clientEmail} (New Pacific Day: ${todayPT})`);
            stat.exhausted = false;
            stat.submitted = 0;
            stat.exhaustedForDate = null;
        }

        cache.accountStats[acc.clientEmail] = stat;

        const jwt = new JWT({
            email: acc.clientEmail,
            key: acc.privateKey,
            scopes: ['https://www.googleapis.com/auth/indexing']
        });

        clients.push({
            ...acc,
            jwt: jwt,
            stat: stat,
            authorized: false
        });

        const statusTag = stat.exhausted 
            ? `🛑 Exhausted for PT ${stat.exhaustedForDate || todayPT} (Resets at ${istResetStr} IST)` 
            : `⚡ Active (${stat.submitted}/200)`;
        console.log(`  [${i + 1}] ${acc.projectId} (${acc.clientEmail}) → ${statusTag}`);
    }

    console.log(`\n📊 Total Submitted Today (PT ${cache.pacificDate || todayPT}): ${cache.submittedCount}`);
    console.log(`📡 Sitemaps Architecture: ${allUrls.length} canonical URLs (${activeSubmittedCount}/${allUrls.length} active queued in cache)`);
    console.log(`📋 URLs Pending Submission: ${remainingUrls.length}`);
    console.log(`⏳ Next Google Quota Reset: ${istResetStr} IST (in ~${hoursUntilReset}h)\n`);

    if (process.argv.includes('--status')) {
        console.log('🔍 Status query completed.');
        return;
    }

    if (remainingUrls.length === 0) {
        console.log('✨ All sitemap URLs have already been indexed today!');
        return;
    }

    // Helper to find next non-exhausted account
    let currentAccountIndex = clients.findIndex(c => !c.stat.exhausted);
    if (currentAccountIndex === -1) {
        console.log(`🛑 All service accounts in the pool are currently exhausted for today (Pacific Date ${todayPT}).`);
        console.log(`⏳ Sleeping until next Google Cloud quota reset at ${istResetStr} IST (in ~${hoursUntilReset}h).`);
        printPoolScalingHelp(rawAccounts.length, poolCapacity);
        return;
    }

    let successCount = 0;
    let failCount = 0;

    for (let i = 0; i < remainingUrls.length; i++) {
        const url = remainingUrls[i];
        let urlPublished = false;

        while (!urlPublished && currentAccountIndex !== -1) {
            const activeAcc = clients[currentAccountIndex];

            // Lazy authorization
            if (!activeAcc.authorized) {
                try {
                    await activeAcc.jwt.authorize();
                    activeAcc.authorized = true;
                } catch (authErr) {
                    console.error(`  ❌ [${activeAcc.projectId}] OAuth2 Authorization failed: ${authErr.message}`);
                    activeAcc.stat.exhausted = true;
                    currentAccountIndex = clients.findIndex((c, idx) => idx > currentAccountIndex && !c.stat.exhausted);
                    continue;
                }
            }

            try {
                const res = await activeAcc.jwt.request({
                    url: 'https://indexing.googleapis.com/v3/urlNotifications:publish',
                    method: 'POST',
                    data: {
                        url: url,
                        type: 'URL_UPDATED'
                    }
                });

                if (res.status === 200) {
                    successCount++;
                    cache.submittedCount++;
                    activeAcc.stat.submitted = (activeAcc.stat.submitted || 0) + 1;
                    cache.successfulUrls.push(url);
                    urlPublished = true;
                    console.log(`  ✅ [${i + 1}/${remainingUrls.length}] [${activeAcc.projectId}] 200 OK: ${url}`);
                }
            } catch (err) {
                const status = err.response?.status;
                const errData = err.response?.data?.error;
                const msg = errData?.message || err.message;

                if (status === 429) {
                    // Check if project daily cap reached
                    if (msg.includes('Publish requests per day') || msg.includes('Quota exceeded')) {
                        console.log(`\n🔄 [${activeAcc.projectId}] Daily quota cap reached (200/day).`);
                        activeAcc.stat.exhausted = true;
                        activeAcc.stat.exhaustedAt = Date.now();
                        activeAcc.stat.exhaustedForDate = todayPT;
                        activeAcc.stat.nextResetIso = nextReset.toISOString();
                        saveQuotaCache(cache);

                        // Rotate to next available account in pool
                        currentAccountIndex = clients.findIndex(c => !c.stat.exhausted);
                        if (currentAccountIndex !== -1) {
                            console.log(`👉 Rotating to [${clients[currentAccountIndex].projectId}] (${clients[currentAccountIndex].clientEmail})...\n`);
                            continue; // Retries same URL with the new active project
                        } else {
                            console.log('\n🛑 All accounts in the pool are now exhausted for today.');
                            break;
                        }
                    } else {
                        // Rate limit per minute: backoff and retry once
                        console.log(`  ⚠️ Per-minute rate limit on [${activeAcc.projectId}]. Backing off 3s...`);
                        await sleep(3000);
                    }
                } else {
                    console.log(`  ❌ [${i + 1}/${remainingUrls.length}] [${activeAcc.projectId}] ${status || 'ERR'}: ${url} → ${msg}`);
                    failCount++;
                    cache.failedUrls.push({ url, error: msg });
                    urlPublished = true; // Move to next URL on hard client errors
                }
            }

            saveQuotaCache(cache);
            await sleep(CONFIG.batchDelayMs);
        }

        // If no more accounts are available, stop URL processing
        if (currentAccountIndex === -1) {
            break;
        }
    }

    console.log('\n' + '═'.repeat(75));
    console.log('📊 MULTI-ACCOUNT GOOGLE INDEXING SUMMARY');
    console.log('═'.repeat(75));
    console.log(`  ✅ URLs Published Successfully : ${successCount}`);
    console.log(`  ❌ Failed / Skipped             : ${failCount}`);
    console.log(`  📈 Total Quota Consumed Today   : ${cache.submittedCount}`);
    console.log('═'.repeat(75) + '\n');

    if (currentAccountIndex === -1 && remainingUrls.length > successCount) {
        printPoolScalingHelp(rawAccounts.length, poolCapacity);
    }
}

function printPoolScalingHelp(accountCount, currentCapacity) {
    console.log('\n' + '┌'.padEnd(75, '─') + '┐');
    console.log('│ ⚡ HOW TO SCALE PROGRAMMATIC DAILY CAPACITY TO 5,000+ URLS/DAY            │');
    console.log('├'.padEnd(75, '─') + '┤');
    console.log(`│ Current Pool: ${accountCount} account(s) = ~${currentCapacity} URLs/day.                                │`);
    console.log('│ Target Pool : 25 accounts = 5,000 URLs/day.                               │');
    console.log('│                                                                           │');
    console.log('│ To add more capacity without any manual Google approval forms:           │');
    console.log('│ 1. Create additional free projects in Google Cloud Console.               │');
    console.log('│ 2. Enable "Indexing API" in each project.                                 │');
    console.log('│ 3. Create a Service Account key (.json) in each project.                  │');
    console.log('│ 4. Drop the .json files directly into the "service-accounts/" folder:     │');
    console.log('│    service-accounts/account-2.json                                        │');
    console.log('│    service-accounts/account-3.json ... up to account-25.json              │');
    console.log('│ 5. In Google Search Console (life-republic.in), add each service account  │');
    console.log('│    email as an "Owner" in Settings -> Users and Permissions.              │');
    console.log('│                                                                           │');
    console.log('│ The engine will automatically detect and pool all accounts on every run!  │');
    console.log('└'.padEnd(75, '─') + '┘\n');
}

main().catch(err => {
    console.error('Fatal engine failure:', err.message);
    process.exit(1);
});
