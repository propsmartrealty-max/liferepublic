const fs = require('fs');
const path = require('path');

const DOMAIN = 'https://life-republic.in';
const PUBLIC_DIR = path.resolve(__dirname, '../public');
const blogsPath = path.resolve(__dirname, '../src/data/blogs.json');
const sectorsPath = path.resolve(__dirname, '../src/data/sectors.json');
const outputPath = path.join(PUBLIC_DIR, 'feed.xml');
const rssOutputPath = path.join(PUBLIC_DIR, 'rss.xml');
const atomOutputPath = path.join(PUBLIC_DIR, 'atom.xml');

function escapeXml(unsafe) {
    if (!unsafe) return '';
    return String(unsafe).replace(/[<>&'"]/g, (c) => {
        switch (c) {
            case '<': return '&lt;';
            case '>': return '&gt;';
            case '&': return '&amp;';
            case "'": return '&apos;';
            case '"': return '&quot;';
            default: return c;
        }
    });
}

function humanizePathTitle(urlPath) {
    if (!urlPath || urlPath === '/') return 'Kolte Patil Life Republic Hinjewadi Pune — Official 390-Acre Township';
    const seg = urlPath.split('/').filter(Boolean).pop() || urlPath;
    return seg
        .replace(/-/g, ' ')
        .replace(/\bbhk\b/gi, 'BHK')
        .replace(/\b24k\b/gi, '24K')
        .replace(/\brera\b/gi, 'RERA')
        .replace(/\bmaharera\b/gi, 'MahaRERA')
        .replace(/\bpmrda\b/gi, 'PMRDA')
        .replace(/\bnri\b/gi, 'NRI')
        .replace(/\bpcmc\b/gi, 'PCMC')
        .replace(/\bpune\b/gi, 'Pune')
        .replace(/\bhinjewadi\b/gi, 'Hinjewadi')
        .replace(/\b\w/g, (m) => m.toUpperCase());
}

function classifyRoute(urlPath) {
    if (urlPath.startsWith('/projects/')) return 'Project Portfolio';
    if (urlPath.startsWith('/location/')) return 'Location & Sector Guide';
    if (urlPath.startsWith('/market-reports/')) return 'Market Research';
    if (urlPath.startsWith('/artifacts/')) return 'Research Artifacts';
    if (urlPath.startsWith('/faqs/')) return 'Verified Buyer FAQs';
    if (urlPath.startsWith('/media-center/')) return 'Township Blog';
    if (urlPath.startsWith('/insights/')) return 'Buyer Insights';
    if (urlPath.startsWith('/search')) return 'Comparison & Specs Guide';
    return 'Township Hub';
}

function extractCanonicalSitemapUrls() {
    const urls = new Set();
    for (const file of ['sitemap.xml', 'sitemap-silos-1.xml']) {
        const fp = path.join(PUBLIC_DIR, file);
        if (!fs.existsSync(fp)) continue;
        const xml = fs.readFileSync(fp, 'utf-8');
        for (const m of xml.matchAll(/<loc>(https:\/\/life-republic\.in[^<]*)<\/loc>/g)) {
            const loc = m[1].trim();
            if (!loc.endsWith('.xml')) urls.add(loc);
        }
    }
    return Array.from(urls);
}

function generateRss() {
    const blogs = JSON.parse(fs.readFileSync(blogsPath, 'utf-8'));
    const sectorsData = JSON.parse(fs.readFileSync(sectorsPath, 'utf-8'));

    const blogByPath = new Map(blogs.map((b) => [`/media-center/${b.slug}`, b]));
    const sectorByPath = new Map();
    for (const s of [...(sectorsData.sectors || []), ...(sectorsData.avenues || []), ...(sectorsData.localities || [])]) {
        sectorByPath.set(`/location/${s.slug}`, s);
        if ((s.slug || '').startsWith('kolte-patil-')) {
            sectorByPath.set(`/projects/${s.slug}`, s);
        }
    }

    const nowIso = new Date().toISOString();
    const nowRfc = new Date().toUTCString();
    const canonicalUrls = extractCanonicalSitemapUrls();

    const items = canonicalUrls.map((url) => {
        const urlPath = url.replace(DOMAIN, '') || '/';
        const blog = blogByPath.get(urlPath);
        const sector = sectorByPath.get(urlPath);

        if (blog) {
            return {
                title: blog.title,
                link: url,
                description: blog.excerpt || blog.title,
                pubDateRfc: new Date(blog.date || '2026-12-20').toUTCString(),
                pubDateIso: new Date(blog.date || '2026-12-20').toISOString(),
                guid: url,
                category: blog.category || 'Township Blog',
            };
        }

        if (sector) {
            return {
                title: `${sector.name} — Kolte Patil Life Republic Hinjewadi`,
                link: url,
                description: `${sector.usp || ''} | Infra: ${sector.infrastructure || '150-ft Spine Road'} | Status: ${sector.rera_possession || 'MahaRERA Approved'}.`,
                pubDateRfc: nowRfc,
                pubDateIso: nowIso,
                guid: url,
                category: classifyRoute(urlPath),
            };
        }

        const title = humanizePathTitle(urlPath);
        const category = classifyRoute(urlPath);
        return {
            title: urlPath === '/' ? title : `${title} | Kolte Patil Life Republic`,
            link: url,
            description: `${title} — verified specifications, MahaRERA registrations, pricing, and Pune Metro Line 3 connectivity inside the 390-acre Kolte Patil Life Republic Hinjewadi township.`,
            pubDateRfc: nowRfc,
            pubDateIso: nowIso,
            guid: url,
            category,
        };
    });

    const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Kolte Patil Life Republic Hinjewadi Pune | Complete Canonical Content Feed</title>
    <link>${DOMAIN}/</link>
    <description>Official real-time feed covering all ${items.length} canonical projects, 67 Pune micro-markets, 31 research artifacts, 24 FAQs, 28 blogs, 17 market reports, and comparison guides for Kolte Patil Life Republic Hinjewadi.</description>
    <language>en-IN</language>
    <lastBuildDate>${nowRfc}</lastBuildDate>
    <atom:link href="${DOMAIN}/feed.xml" rel="self" type="application/rss+xml"/>
    <atom:link href="https://pubsubhubbub.appspot.com/" rel="hub"/>
    <image>
      <url>${DOMAIN}/logo.webp</url>
      <title>Kolte Patil Life Republic</title>
      <link>${DOMAIN}/</link>
    </image>
${items.map((item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${item.link}</link>
      <guid isPermaLink="true">${item.guid}</guid>
      <description>${escapeXml(item.description)}</description>
      <category>${escapeXml(item.category)}</category>
      <pubDate>${item.pubDateRfc}</pubDate>
    </item>`).join('\n')}
  </channel>
</rss>\n`;

    const atomXml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>Kolte Patil Life Republic Hinjewadi Pune | Atom Feed</title>
  <subtitle>Verified MahaRERA clusters, 67 Pune micro-market guides, research artifacts, FAQs, and market reports across Kolte Patil Life Republic.</subtitle>
  <link href="${DOMAIN}/atom.xml" rel="self" type="application/atom+xml"/>
  <link href="${DOMAIN}/" rel="alternate" type="text/html"/>
  <link href="https://pubsubhubbub.appspot.com/" rel="hub"/>
  <id>${DOMAIN}/</id>
  <updated>${nowIso}</updated>
  <author>
    <name>Kolte Patil Life Republic Editorial &amp; Engineering Team</name>
  </author>
${items.map((item) => `  <entry>
    <title>${escapeXml(item.title)}</title>
    <link href="${item.link}" rel="alternate" type="text/html"/>
    <id>${item.guid}</id>
    <updated>${item.pubDateIso}</updated>
    <summary>${escapeXml(item.description)}</summary>
    <category term="${escapeXml(item.category)}"/>
  </entry>`).join('\n')}
</feed>\n`;

    fs.writeFileSync(outputPath, rssXml, 'utf-8');
    fs.writeFileSync(rssOutputPath, rssXml, 'utf-8');
    fs.writeFileSync(atomOutputPath, atomXml, 'utf-8');
    console.log(`✅ Generated RSS/Atom feeds with ${items.length} canonical URLs + Google WebSub hub at public/feed.xml, public/rss.xml, and public/atom.xml`);
}

generateRss();
