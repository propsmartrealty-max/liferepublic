export interface ProjectAltContext {
    name?: string;
    title?: string;
    category?: string;
    configuration?: string;
    location?: string;
    sector?: string;
    rera?: string;
}

export type ProjectImageRole =
    | 'hero'
    | 'card'
    | 'modal'
    | 'thumbnail'
    | 'floorPlan'
    | 'gallery'
    | 'masterLayout'
    | 'amenity';

interface ProjectAltOptions {
    index?: number;
    label?: string;
    src?: string;
}

const TOKEN_MAP: Record<string, string> = {
    bhk: 'BHK',
    '24k': '24K',
    nri: 'NRI',
    pmrda: 'PMRDA',
    rera: 'RERA',
    maharera: 'MahaRERA',
    sos: 'Sound of Soul',
    sosa1: 'Clubhouse Pavilion',
    sosa2: 'Landscaped Courtyard',
    sosa5: 'Row House Avenue',
    oa: 'Oro Avenue',
    unnn: 'The Universe',
    arrrr: 'Arezo',
    atmosb: 'Atmos',
    duat: 'Duet',
    mplan: 'Master Plan',
    thumb: 'Overview',
    '3d': '3D',
};

/**
 * Turns an asset path or filename into a readable subject label for image alt attributes.
 */
export function humanizeImageFilename(src?: string): string {
    if (!src) return '';
    try {
        const cleanPath = decodeURIComponent(src.split('?')[0].split('#')[0]);
        const base = cleanPath.split('/').pop() || '';
        const withoutExt = base.replace(/\.(jpg|jpeg|png|webp|avif|svg)+$/gi, '').replace(/\.jpg$/i, '');

        const cleaned = withoutExt
            .replace(/^\d{7,}/, '')
            .replace(/^\d{7,}/, '')
            .replace(/1795[-x×]9(29|30)/gi, '')
            .replace(/728x728/gi, '')
            .replace(/911\s*x\s*500/gi, '')
            .replace(/_11zon/gi, '')
            .replace(/\bcopy\b/gi, '')
            .replace(/flipchart.*$/i, 'Showcase Visual')
            .replace(/video\s*thumb\s*images/gi, 'Showcase Elevation')
            .replace(/project\s*banner/gi, 'Project Elevation')
            .replace(/top\s*banner/gi, 'Architectural Elevation')
            .replace(/dji[_\-\s]*\d+/gi, 'Aerial View')
            .replace(/dsc[_\-\s]*\d+/gi, 'Township Boulevard')
            .replace(/16iwl4kistlc6[a-z0-9]*/gi, 'Row House Residence')
            .replace(/[_~]+/g, ' ')
            .replace(/([a-z])([A-Z])/g, '$1 $2')
            .replace(/(\d)(bhk)\b/gi, '$1 BHK')
            .replace(/-/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();

        if (!cleaned || /^[\d\s()]+$/.test(cleaned)) {
            return '';
        }

        const words = cleaned
            .split(' ')
            .filter(Boolean)
            .map((word) => {
                const lower = word.toLowerCase().replace(/[()]/g, '');
                if (TOKEN_MAP[lower]) return TOKEN_MAP[lower];
                if (/^\d+$/.test(lower)) return word.replace(/[()]/g, '');
                return lower.charAt(0).toUpperCase() + lower.slice(1);
            });

        return words.join(' ').replace(/\s+/g, ' ').trim();
    } catch {
        return '';
    }
}

function getCleanProjectName(project: ProjectAltContext): string {
    const raw = (project.name || project.title || 'Life Republic Residences').split('|')[0].trim();
    return raw.toLowerCase().includes('kolte') ? raw : `Kolte Patil ${raw}`;
}

function getCleanSectorPhrase(project: ProjectAltContext): string {
    const raw = (project.sector || project.location || '').trim();
    if (!raw) return 'Life Republic Hinjewadi, Pune';
    if (raw.toLowerCase().includes('life republic')) return `${raw}, Hinjewadi Pune`;
    return `${raw}, Kolte Patil Life Republic Hinjewadi`;
}

/**
 * Generates contextual, unique SEO alt attributes for project cards, heroes, plans, and galleries.
 */
export function buildProjectImageAlt(
    project: ProjectAltContext,
    role: ProjectImageRole,
    options: ProjectAltOptions = {}
): string {
    const cleanName = getCleanProjectName(project);
    const sectorPhrase = getCleanSectorPhrase(project);
    const config = project.configuration || project.category || 'Luxury Residences';
    const idxSuffix = typeof options.index === 'number' ? ` ${options.index + 1}` : '';
    const fileLabel = humanizeImageFilename(options.src);

    switch (role) {
        case 'hero':
            return `${cleanName} – ${config} Architectural Exterior Elevation at ${sectorPhrase}`;
        case 'card':
            return `${cleanName} ${config} Homes Card Preview – ${sectorPhrase}`;
        case 'modal':
            return `${cleanName} Overview Visual${project.rera ? ` (MahaRERA ${project.rera})` : ''} at ${sectorPhrase}`;
        case 'thumbnail':
            return `${cleanName}${fileLabel ? ` ${fileLabel}` : ''} Perspective View${idxSuffix} – Life Republic Hinjewadi, Pune`;
        case 'floorPlan': {
            const label = options.label || fileLabel || 'Architectural Layout';
            return `${cleanName} ${label} Floor Plan${idxSuffix} – ${sectorPhrase}`;
        }
        case 'gallery': {
            const detail = options.label || fileLabel || 'Project Gallery View';
            return `${cleanName} ${detail}${idxSuffix} Interior and Exterior Showcase at Life Republic Hinjewadi`;
        }
        case 'masterLayout':
            return `${cleanName} Master Site Plan and Tower Layout Map – ${sectorPhrase}`;
        case 'amenity': {
            const detail = options.label || fileLabel || 'Township Amenity';
            return `${detail} Facility at ${cleanName}, ${sectorPhrase}`;
        }
    }
}

/**
 * Generates descriptive alt text for editorial guides, insights, and market report cover images.
 */
export function buildArticleImageAlt(title: string, category?: string): string {
    const cleanTitle = (title || 'Kolte Patil Life Republic Real Estate Report').trim();
    const cat = category ? `${category} – ` : '';
    if (cleanTitle.toLowerCase().includes('life republic')) {
        return `${cat}${cleanTitle} Featured Township Visual`;
    }
    return `${cat}${cleanTitle} at Kolte Patil Life Republic Hinjewadi, Pune`;
}

/**
 * Generates descriptive alt text for township and cluster amenities.
 */
export function buildAmenityImageAlt(name: string, description?: string, src?: string): string {
    const cleanName = (name || humanizeImageFilename(src) || 'Township Lifestyle Amenity').trim();
    const descPart = description ? ` (${description.replace(/\.$/, '')})` : '';
    return `${cleanName}${descPart} at Kolte Patil Life Republic Hinjewadi, Pune`;
}

/**
 * Generates descriptive alt text for sector and micro-market location cards/maps.
 */
export function buildSectorImageAlt(sectorName: string, subtitle?: string): string {
    const cleanSector = (sectorName || 'Hinjewadi').trim();
    const extra = subtitle ? ` (${subtitle})` : '';
    return `${cleanSector}${extra} Integrated Township Sector Master Plan – Kolte Patil Life Republic, Pune`;
}

/**
 * Generates descriptive alt text for brand emblems, aerial views, brochures, and institutional visuals.
 */
export function buildTownshipVisualAlt(subject: string, context?: string): string {
    const base = subject.trim();
    return context ? `${base} – ${context}` : `${base} – Kolte Patil Life Republic Hinjewadi, Pune`;
}
