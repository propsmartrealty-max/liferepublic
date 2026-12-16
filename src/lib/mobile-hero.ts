export const MOBILE_HERO_MAP: Record<string, string> = {
    '/images/projects/1727356856project_banner___1795-930.jpg': '/images/mobile-hero/canvas.webp',
    '/images/projects/1774005462Top_Banner-1795x930.jpg.jpeg': '/images/mobile-hero/echoes.webp',
    '/images/project/banner/175076037117497235991795x930.jpg': '/images/mobile-hero/qrious.webp',
    '/images/projects/1747221568duet_banner.jpg': '/images/mobile-hero/duet.webp',
    '/images/projects/1718284587atmosb.webp': '/images/mobile-hero/atmos.webp',
    '/images/project/banner/1710841863video-thumb-images1795-929.webp': '/images/mobile-hero/24k-espada.webp',
    '/images/project/banner/1718811004sos1795-930.webp': '/images/mobile-hero/sound-of-soul.webp',
    '/images/projects/17523100953-bhk-flats-in-pune-hinjewadi-aros-life-republic.webp': '/images/mobile-hero/aros.webp',
    '/images/projects/1719304446unnn1795-930.webp': '/images/mobile-hero/universe.webp',
    '/images/project/banner/1719302446noraa1795-930.webp': '/images/mobile-hero/nora.webp',
    '/images/projects/1719301346arrrr1795-930.webp': '/images/mobile-hero/arezo.webp',
    '/images/project/banner/1718816352oa1795-930.webp': '/images/mobile-hero/oro-avenue.webp',
    '/images/project/banner/17261448181718806116it1795-930.webp': '/images/mobile-hero/i-towers.webp',
    '/images/project/banner/1710841939video-thumb-images1795-929.webp': '/images/mobile-hero/first-avenue.webp',
    '/images/project/banner/172614435417182629801795-930.webp': '/images/mobile-hero/3rd-avenue.webp',
};

export function getMobileHeroPath(desktopImage?: string): string | undefined {
    if (!desktopImage) return undefined;
    return MOBILE_HERO_MAP[desktopImage];
}
