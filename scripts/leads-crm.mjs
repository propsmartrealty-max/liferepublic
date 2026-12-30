#!/usr/bin/env node
/**
 * Kolte Patil Life Republic — Local Leads CRM CLI
 * Reads configuration from .env.local (never logged or committed) to:
 *   - View live Cloudflare D1 leads via authenticated GET /api/leads-export
 *   - Export full CSV snapshots (`npm run leads -- csv`)
 *   - Sync Cloudflare D1 leads -> Google Apps Script CRM (`npm run leads -- sync`)
 *   - Run real-time Apps Script + Cloudflare relay diagnostics (`npm run leads -- test`)
 *   - Check live relay readiness (`npm run leads -- status`)
 */
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const BASE_URL = 'https://life-republic.in';
const DEFAULT_GAS_EXEC_URL =
    'https://script.google.com/macros/s/AKfycbwhnnM-zElRdc75APjetKMcngrvLAnXG_dqrSmcfV2iSzxG7-J7Bx4uAwzlgrPRXoP1Uw/exec';

function loadEnvLocal() {
    const envPath = path.join(ROOT, '.env.local');
    const vars = {};
    if (!fs.existsSync(envPath)) return vars;
    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eq = trimmed.indexOf('=');
        if (eq <= 0) continue;
        const key = trimmed.slice(0, eq).trim();
        let val = trimmed.slice(eq + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
        }
        vars[key] = val;
    }
    return vars;
}

const envLocal = loadEnvLocal();
const adminToken = process.env.LEADS_ADMIN_TOKEN || envLocal.LEADS_ADMIN_TOKEN || '';
const gasExecUrl = process.env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL || envLocal.GOOGLE_APPS_SCRIPT_WEBHOOK_URL || DEFAULT_GAS_EXEC_URL;
const args = process.argv.slice(2);
const command = (args[0] || 'list').toLowerCase();

async function main() {
    if (command === 'test') {
        const [relayRes, gasGetRes, gasPostRes] = await Promise.all([
            fetch(`${BASE_URL}/api/leads`),
            fetch(gasExecUrl),
            fetch(gasExecUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ secret: '__healthcheck_probe__' }),
            }),
        ]);
        const relay = await relayRes.json().catch(() => null);
        const gasGet = await gasGetRes.json().catch(() => null);
        const gasPost = await gasPostRes.json().catch(() => null);

        const report = {
            cloudflareRelay: { status: relayRes.status, readiness: relay?.readiness || null },
            appsScriptGet: { status: gasGetRes.status, body: gasGet },
            appsScriptPostAuthCheck: { status: gasPostRes.status, body: gasPost },
        };

        if (adminToken && relay?.readiness?.googleSheetSecretConfigured) {
            const syncRes = await fetch(`${BASE_URL}/api/leads-export`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${adminToken}`,
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({ action: 'sync_google_sheet', limit: 200 }),
            });
            report.liveSync = { status: syncRes.status, body: await syncRes.json().catch(() => null) };
        } else {
            report.liveSync = {
                skipped: true,
                reason: !relay?.readiness?.googleSheetSecretConfigured
                    ? 'GOOGLE_APPS_SCRIPT_SECRET missing in Cloudflare Pages'
                    : 'LEADS_ADMIN_TOKEN missing locally',
            };
        }

        console.log(JSON.stringify(report, null, 2));
        if (!relay?.readiness?.googleSheetSecretConfigured) process.exitCode = 2;
        return;
    }

    if (command === 'status') {
        const res = await fetch(`${BASE_URL}/api/leads`);
        const json = await res.json();
        console.log(JSON.stringify(json, null, 2));
        return;
    }

    if (!adminToken) {
        console.error('Error: LEADS_ADMIN_TOKEN not found in environment or .env.local.');
        process.exit(1);
    }

    if (command === 'sync') {
        const res = await fetch(`${BASE_URL}/api/leads-export`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${adminToken}`,
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            body: JSON.stringify({ action: 'sync_google_sheet', limit: 200 }),
        });
        const data = await res.json();
        console.log(JSON.stringify(data, null, 2));
        if (!res.ok || data.error) process.exit(1);
        return;
    }

    if (command === 'csv') {
        const res = await fetch(`${BASE_URL}/api/leads-export?format=csv&limit=2000`, {
            headers: { Authorization: `Bearer ${adminToken}` },
        });
        if (!res.ok) {
            console.error(await res.text());
            process.exit(1);
        }
        const outArg = args[1] || `leads-export-${new Date().toISOString().slice(0, 10)}.local.csv`;
        const csv = await res.text();
        fs.writeFileSync(path.resolve(ROOT, outArg), csv, 'utf8');
        console.log(`Saved CSV to ${outArg} (${csv.split(/\r?\n/).length - 1} rows).`);
        return;
    }

    const res = await fetch(`${BASE_URL}/api/leads-export?limit=500`, {
        headers: {
            Authorization: `Bearer ${adminToken}`,
            Accept: 'application/json',
        },
    });
    const data = await res.json();
    if (!res.ok || !data?.success) {
        console.error('Failed to fetch leads:', data?.error || res.status);
        process.exit(1);
    }

    console.log(`Total leads in Cloudflare D1: ${data.totalInDb}`);
    console.log('Readiness:', JSON.stringify(data.readiness));
    console.log('Counts by status:', JSON.stringify(data.countsByStatus));

    if (Array.isArray(data.leads) && data.leads.length > 0) {
        console.table(
            data.leads.slice(0, 50).map((l) => ({
                id: l.id,
                created_at: l.created_at,
                name: l.name,
                phone: l.phone,
                cluster: l.project_id,
                config: l.configuration,
                status: l.status || 'New',
                source: l.source,
            }))
        );
    } else {
        console.log('No rows in Cloudflare D1 yet.');
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
