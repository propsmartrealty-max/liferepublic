const fs = require('fs');
const path = require('path');

const DOMAIN = 'https://life-republic.in';
const blogsPath = path.resolve(__dirname, '../src/data/blogs.json');
const sectorsPath = path.resolve(__dirname, '../src/data/sectors.json');
const outputPath = path.resolve(__dirname, '../public/feed.xml');
const rssOutputPath = path.resolve(__dirname, '../public/rss.xml');

function escapeXml(unsafe) {
    if (!unsafe) return '';
    return unsafe.replace(/[<>&'"]/g, function (c) {
        switch (c) {
            case '<': return '&lt;';
            case '>': return '&gt;';
            case '&': return '&amp;';
            case '\'': return '&apos;';
            case '"': return '&quot;';
        }
    });
}

function generateRss() {
    const blogs = JSON.parse(fs.readFileSync(blogsPath, 'utf-8'));
    const sectorsData = JSON.parse(fs.readFileSync(sectorsPath, 'utf-8'));
    const sectors = sectorsData.sectors || [];

    const items = [];

    // Canonical /media-center/<slug> blog entries
    blogs.forEach((blog) => {
        const canonicalBlogUrl = `${DOMAIN}/media-center/${blog.slug}`;
        items.push({
            title: blog.title,
            link: canonicalBlogUrl,
            description: blog.excerpt,
            pubDate: new Date(blog.date || '2026-12-20').toUTCString(),
            guid: canonicalBlogUrl,
            category: blog.category || 'Real Estate'
        });
    });

    // Canonical sector/project links + Artifact & FAQ hubs
    sectors.forEach((sector) => {
        const targetPath = (sector.slug || '').startsWith('kolte-patil-')
            ? `/projects/${sector.slug}`
            : `/location/${sector.slug}`;
        const url = `${DOMAIN}${targetPath}`;
        items.push({
            title: `${sector.name} - Luxury Residences at Kolte Patil Life Republic Hinjewadi`,
            link: url,
            description: `${sector.usp || sector.branding || ''} | Segment: ${sector.segment || 'Premium'}. Status: ${sector.rera_possession || 'MahaRERA Approved'}.`,
            pubDate: new Date().toUTCString(),
            guid: url,
            category: 'Project Launch'
        });
    });

    items.push({
        title: 'Kolte Patil Life Republic Research Artifacts & 26 Spec Dossiers (2026)',
        link: `${DOMAIN}/artifacts`,
        description: 'Complete library of 26 verified technical specification sheets, 390-acre master maps, 2026 price ledgers, MahaRERA tables, and carpet comparisons.',
        pubDate: new Date().toUTCString(),
        guid: `${DOMAIN}/artifacts`,
        category: 'Research Artifacts'
    });

    items.push({
        title: 'Kolte Patil Life Republic 110+ Project & MahaRERA FAQ Encyclopedia',
        link: `${DOMAIN}/faqs`,
        description: '22 dedicated buyer FAQ guides covering all 16 Life Republic internal projects, Pune Metro Line 3, pricing, GST, stamp duty, and NRI FEMA rules.',
        pubDate: new Date().toUTCString(),
        guid: `${DOMAIN}/faqs`,
        category: 'Buyer FAQs'
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Kolte Patil Life Republic Hinjewadi Pune | Blogs, Artifacts &amp; Project Updates</title>
    <link>${DOMAIN}/</link>
    <description>Official updates, 24 sector blogs, 26 technical artifacts, 110+ FAQs, floor plans, RERA approvals, and market reports for Kolte Patil Life Republic Hinjewadi Pune.</description>
    <language>en-IN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${DOMAIN}/feed.xml" rel="self" type="application/rss+xml"/>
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
      <pubDate>${item.pubDate}</pubDate>
    </item>`).join('\n')}
  </channel>
</rss>`;

    fs.writeFileSync(outputPath, xml, 'utf-8');
    fs.writeFileSync(rssOutputPath, xml, 'utf-8');
    console.log(`✅ Generated RSS/Atom Feed with ${items.length} items at public/feed.xml and public/rss.xml`);
}

generateRss();
