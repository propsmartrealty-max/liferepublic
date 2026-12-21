import { generateLongTailKeywords } from './seo-clusters';
import { ALL_ECOSYSTEM_PROJECTS } from './ecosystem-content';

export interface InsightArticle {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    category: string;
    publishDate: string;
    tags: string[];
}

export const getInsightData = (slug: string): InsightArticle | null => {
    const keywords = generateLongTailKeywords();
    const cluster = keywords.find((k) => k.slug === slug);
    if (!cluster) return null;

    const baseTitle = cluster.name;
    const isConfiguration =
        slug.includes('bhk') || slug.includes('row-houses') || slug.includes('villa') || slug.includes('plot') || slug.includes('echoes');

    const matchingProjects = ALL_ECOSYSTEM_PROJECTS.filter((p) => {
        if (slug.includes('2-bhk') || slug.includes('ready-possession')) return p.tags.includes('2bhk');
        if (slug.includes('3-bhk')) return p.tags.includes('3bhk');
        if (slug.includes('4-bhk')) return p.tags.includes('4bhk');
        if (slug.includes('row-houses')) return p.tags.includes('row-house');
        if (slug.includes('villa')) return p.tags.includes('villa');
        if (slug.includes('plot')) return p.tags.includes('plot');
        if (slug.includes('echoes')) return p.id === 'echoes';
        return p.status === 'New Launch' || p.status === 'Active';
    }).slice(0, 6);

    const projectRowsHtml = matchingProjects
        .map(
            (p) =>
                `<tr><td class="py-2.5 px-3 border-b border-gray-200 font-semibold"><a href="/projects/${p.slug}">${p.name}</a> (${p.sector})</td><td class="py-2.5 px-3 border-b border-gray-200">${p.typologyLabel}</td><td class="py-2.5 px-3 border-b border-gray-200">${p.carpetRange}</td><td class="py-2.5 px-3 border-b border-gray-200 font-bold">${p.price}</td><td class="py-2.5 px-3 border-b border-gray-200 font-mono text-xs">${p.rera}</td></tr>`
        )
        .join('');

    const content = `
        <p class="mb-4">
            <strong>${baseTitle}</strong> sits inside Pune West's landmark 390+ acre <strong>Kolte Patil Life Republic</strong> integrated township at Survey No. 74, Marunji–Hinjewadi. Engineered with over 70% open landscaped greens, a 150-ft arterial Spine Road, and operational civic infrastructure supporting 20,000+ residents, every residential cluster carries an independent MahaRERA registration.
        </p>
        <h2 class="text-2xl font-sans font-bold mt-8 mb-4">Matching Clusters &amp; Verified MahaRERA Pricing (${baseTitle})</h2>
        <div class="overflow-x-auto my-6 rounded-xl border border-gray-200 bg-white">
            <table class="w-full text-left text-sm border-collapse">
                <thead>
                    <tr class="bg-gray-100 text-[#202124]">
                        <th class="py-2.5 px-3">Project &amp; Sector</th>
                        <th class="py-2.5 px-3">Configuration</th>
                        <th class="py-2.5 px-3">Carpet Area</th>
                        <th class="py-2.5 px-3">Starting Price</th>
                        <th class="py-2.5 px-3">MahaRERA</th>
                    </tr>
                </thead>
                <tbody>${projectRowsHtml}</tbody>
            </table>
        </div>
        <h2 class="text-2xl font-sans font-bold mt-8 mb-4">Connectivity, Social Infrastructure &amp; Investment Metrics</h2>
        <ul class="list-disc pl-6 mb-6 space-y-2">
            <li><strong>IT Corridor Distance:</strong> Just ~4.5 km (8–12 mins via 150-ft Spine Road) from Rajiv Gandhi Infotech Park Phase 1 campuses including Infosys, Wipro, TCS, and Cognizant.</li>
            <li><strong>Rapid Transit Upside:</strong> ~5–8 minute feeder access to elevated stations on Pune Metro Line 3 plus rapid PMRDA 110m Ring Road access toward the Mumbai–Pune Expressway.</li>
            <li><strong>Operational Campus Life:</strong> Walkable access to Crimson Anisha Global School (4.5-acre campus), a 3.5-acre Central Urban Park, multiple clubhouses, and an on-campus captive fire station.</li>
            <li><strong>Authorized Sales Desk:</strong> MahaRERA Agent Registration A0321262401295 · <a href="/artifacts/kolte-patil-life-republic-all-16-projects-price-carpet-matrix-2026">Open Full 16-Sector Price Artifact</a> &amp; <a href="/faqs">Browse 110+ Cluster FAQs</a>.</li>
        </ul>
    `;

    return {
        slug: cluster.slug,
        title: `${baseTitle} | Kolte Patil Life Republic Hinjewadi`,
        excerpt: `Verified buyer intelligence for ${baseTitle}: Compare matching sectors, carpet areas, indicative prices, possession dates, and MahaRERA IDs inside Kolte Patil Life Republic Hinjewadi.`,
        content,
        category: isConfiguration ? 'Configurations' : 'Market Trends',
        publishDate: '2026-12-20',
        tags: [baseTitle, 'Kolte Patil Life Republic', 'Hinjewadi Real Estate', 'MahaRERA A0321262401295'],
    };
};
