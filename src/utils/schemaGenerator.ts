import type { Project } from '../lib/types';
import { getProjectSlug } from '../data/slug-registry';
import { buildProjectImageAlt, humanizeImageFilename } from '../lib/image-seo';

const DOMAIN = 'https://life-republic.in';

export interface GlobalSchemaOptions {
    title?: string;
    description?: string;
    image?: string;
    imageAlt?: string;
    dateModified?: string;
}

function classifyWebPageSchemaType(path: string): string {
    const clean = (path || '/').toLowerCase();
    if (
        clean === '/projects' ||
        clean === '/locations-directory' ||
        clean === '/kolte-patil-projects-pune' ||
        clean === '/pune-real-estate-infrastructure' ||
        clean === '/artifacts' ||
        clean === '/faqs' ||
        clean === '/media-center' ||
        clean === '/market-reports' ||
        clean === '/insights' ||
        clean === '/sitemap' ||
        /^\/[234]-bhk-flats-in-(?:hinjewadi|pune)/.test(clean)
    ) {
        return 'CollectionPage';
    }
    if (
        clean === '/about' ||
        clean === '/editorial-policy' ||
        clean === '/township-guide' ||
        clean === '/township-intelligence' ||
        clean === '/sustainability'
    ) {
        return 'AboutPage';
    }
    if (clean === '/contact' || clean === '/life-republic-sales-office-hinjewadi') {
        return 'ContactPage';
    }
    if (clean === '/search' || clean.startsWith('/search/')) {
        return 'SearchResultsPage';
    }
    return 'WebPage';
}

export const generateGlobalSchema = (path: string = '/', options: GlobalSchemaOptions = {}) => {
    const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
    const pageUrl = `${DOMAIN}${normalizedPath}`;
    const pageTitle = options.title || 'Kolte Patil Life Republic Hinjewadi | 390-Acre Township';
    const pageDesc =
        options.description ||
        'Explore Kolte Patil Life Republic Hinjewadi, a 390-acre integrated township in Pune with premium 2, 3 & 4 BHK flats and luxury villas.';
    const primaryImageUrl = options.image
        ? options.image.startsWith('http')
            ? options.image
            : `${DOMAIN}${options.image}`
        : `${DOMAIN}/hero-new.webp`;
    const primaryImageAlt =
        options.imageAlt || `${pageTitle} – Architectural Showcase at Kolte Patil Life Republic Hinjewadi, Pune`;
    const dateModified = options.dateModified || '2026-12-27';

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@id': `${DOMAIN}/#organization`,
                '@type': 'RealEstateAgent',
                'name': 'Kolte Patil Life Republic Hinjewadi',
                'url': DOMAIN,
                'logo': {
                    '@id': `${DOMAIN}/#logo`,
                    '@type': 'ImageObject',
                    'url': `${DOMAIN}/logo-theme.png`,
                    'contentUrl': `${DOMAIN}/logo-theme.png`,
                    'name': 'Kolte Patil Life Republic Emblem',
                    'caption': 'Kolte Patil Life Republic Hinjewadi 390-Acre Township Logo'
                },
                'image': { '@id': `${DOMAIN}/#logo` },
                'telephone': '+91-7744009295',
                'priceRange': '₹78L - ₹3.5Cr',
                'address': {
                    '@type': 'PostalAddress',
                    'streetAddress': 'Survey No. 74, Marunji Road, Hinjewadi-Kasarsai Road',
                    'addressLocality': 'Hinjewadi, Pune',
                    'addressRegion': 'Maharashtra',
                    'postalCode': '411057',
                    'addressCountry': 'IN'
                },
                'sameAs': [
                    'https://www.koltepatil.com/',
                    'https://en.wikipedia.org/wiki/Kolte-Patil_Developers',
                    'https://www.facebook.com/KoltePatilDevelopers/',
                    'https://www.linkedin.com/company/kolte-patil-developers-limited/',
                    'https://www.youtube.com/c/KoltePatilDevelopersLtd'
                ],
                'parentOrganization': {
                    '@type': 'Organization',
                    'name': 'Kolte Patil Developers Ltd.',
                    'url': 'https://www.koltepatil.com/'
                },
                'geo': {
                    '@type': 'GeoCoordinates',
                    'latitude': 18.6186,
                    'longitude': 73.7147
                },
                'hasMap': 'https://maps.google.com/?cid=1236873151214041762',
                'areaServed': [
                    'Pune', 'Hinjewadi', 'Marunji', 'Wakad', 'Baner', 'Balewadi', 'Mahalunge',
                    'Pimple Nilakh', 'Bavdhan', 'Bhugaon', 'Kothrud', 'PCMC', 'Tathawade',
                    'Punawale', 'Kiwale', 'Kharadi', 'Wagholi', 'Viman Nagar', 'Sinhgad Road',
                    'Katraj', 'Undri', 'West Pune'
                ],
                'openingHoursSpecification': [
                    {
                        '@type': 'OpeningHoursSpecification',
                        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                        'opens': '09:00',
                        'closes': '19:00'
                    }
                ]
            },
            {
                '@type': 'ImageObject',
                '@id': `${pageUrl}#primaryimage`,
                'url': primaryImageUrl,
                'contentUrl': primaryImageUrl,
                'caption': primaryImageAlt,
                'representativeOfPage': true
            },
            {
                '@type': 'WebSite',
                '@id': `${DOMAIN}/#website`,
                'url': DOMAIN,
                'name': 'Kolte Patil Life Republic',
                'description': '390-Acre Integrated Township in Hinjewadi, Pune & Pune Real Estate Intelligence Portal',
                'publisher': { '@id': `${DOMAIN}/#organization` },
                'inLanguage': 'en-IN',
                'keywords': 'Kolte Patil Life Republic Hinjewadi, 2 BHK Flats Pune, 3 BHK Flats Pune, 4 BHK Villas Pune, MahaRERA Township Marunji',
                'potentialAction': [{
                    '@type': 'SearchAction',
                    'target': `${DOMAIN}/search?q={search_term_string}`,
                    'query-input': 'required name=search_term_string'
                }]
            },
            {
                '@type': classifyWebPageSchemaType(normalizedPath),
                '@id': `${pageUrl}#webpage`,
                'url': pageUrl,
                'name': pageTitle,
                'isPartOf': { '@id': `${DOMAIN}/#website` },
                'about': { '@id': `${DOMAIN}/#organization` },
                'keywords': 'Kolte Patil Life Republic Hinjewadi, Pune Real Estate, 2 3 4 BHK Flats Pune, MahaRERA Registered',
                'provider': { '@id': `${DOMAIN}/#organization` },
                'mainEntity': { '@id': `${DOMAIN}/#organization` },
                'primaryImageOfPage': { '@id': `${pageUrl}#primaryimage` },
                'inLanguage': 'en-IN',
                'dateModified': dateModified,
                'speakable': {
                    '@type': 'SpeakableSpecification',
                    'cssSelector': ['.serp-direct-answer', 'h1', 'h2', 'article p', '.faq-answer', '[data-ai-grounding="true"]']
                },
                'description': pageDesc
            }
        ]
    };
};

export const generateFAQSchema = (faqs: { question: string; answer: string }[]) => {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };
};

export const generateSiteNavigationSchema = () => {
    return {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'itemListElement': [
            { '@type': 'SiteNavigationElement', 'position': 1, 'name': 'All 16 Clusters & Projects', 'url': `${DOMAIN}/projects` },
            { '@type': 'SiteNavigationElement', 'position': 2, 'name': '2026 Price List', 'url': `${DOMAIN}/location/kolte-patil-life-republic-price` },
            { '@type': 'SiteNavigationElement', 'position': 3, 'name': '390-Acre Master Plan', 'url': `${DOMAIN}/location/kolte-patil-life-republic-master-plan` },
            { '@type': 'SiteNavigationElement', 'position': 4, 'name': 'Research Artifacts (31)', 'url': `${DOMAIN}/artifacts` },
            { '@type': 'SiteNavigationElement', 'position': 5, 'name': 'Cluster & RERA FAQs', 'url': `${DOMAIN}/faqs` },
            { '@type': 'SiteNavigationElement', 'position': 6, 'name': 'Media Center & Blogs', 'url': `${DOMAIN}/media-center` },
            { '@type': 'SiteNavigationElement', 'position': 7, 'name': 'Market Reports', 'url': `${DOMAIN}/market-reports` },
            { '@type': 'SiteNavigationElement', 'position': 8, 'name': 'Sales Office & Visit', 'url': `${DOMAIN}/life-republic-sales-office-hinjewadi` }
        ]
    };
};

export const generateImageGallerySchema = (project: Project) => {
    const images = project.gallery?.map((g) => (typeof g === 'string' ? g : g.url)) || [project.image];
    return {
        '@context': 'https://schema.org',
        '@type': 'ImageGallery',
        'name': `${project.title} Image Gallery`,
        'description': `project images and floor plans for ${project.title} at Life Republic Hinjewadi.`,
        'image': images.map((url, idx) => {
            const label = humanizeImageFilename(url) || `Gallery View ${idx + 1}`;
            return {
                '@type': 'ImageObject',
                'contentUrl': url,
                'name': `${project.title.split('|')[0].trim()} - ${label}`,
                'caption': buildProjectImageAlt(project, 'gallery', { index: idx, src: url })
            };
        })
    };
};

export const generateProjectSchema = (project: Project) => {
    const images =
        project.gallery?.map((g) => (typeof g === 'string' ? g : g.url)) || [
            project.image,
        ];

    const bedrooms = parseInt(project.features.find(f => f.includes('BHK'))?.match(/\d+/)?.[0] || '0', 10);
    const floorSize = project.features.find(f => f.toLowerCase().includes('sq.ft') || f.toLowerCase().includes('sqft'))?.match(/\d+/)?.[0];

    const projectUrl = `${DOMAIN}/projects/${project.id}`;

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'RealEstateListing',
                '@id': `${projectUrl}#listing`,
                'url': projectUrl,
                'name': `${project.title} | ${project.category} in Hinjewadi`,
                'description': project.description,
                'image': images,
                'datePosted': '2024-01-01',
                'address': {
                    '@type': 'PostalAddress',
                    'streetAddress': `${project.location || 'Sector'}, Life Republic Township`,
                    'addressLocality': 'Hinjewadi, Pune',
                    'addressRegion': 'Maharashtra',
                    'postalCode': '411057',
                    'addressCountry': 'IN'
                },
                'geo': {
                    '@type': 'GeoCoordinates',
                    'latitude': '18.5995',
                    'longitude': '73.7153'
                },
                'brand': {
                    '@type': 'Brand',
                    'name': 'Kolte Patil'
                },
                'itemListElement': [
                    {
                        '@type': 'Accommodation',
                        'name': `${project.title} Residence`,
                        'numberOfRooms': bedrooms > 0 ? bedrooms : undefined,
                        'floorSize': floorSize ? {
                            '@type': 'QuantitativeValue',
                            'value': floorSize,
                            'unitCode': 'FTK'
                        } : undefined,
                        'amenityFeature': project.amenities?.map((amenity) => ({
                            '@type': 'LocationFeatureSpecification',
                            'name': amenity,
                            'value': true
                        }))
                    }
                ],
                'offers': {
                    '@type': 'Offer',
                    'priceCurrency': 'INR',
                    'price': parsePrice(project.price),
                    'priceSpecification': {
                        '@type': 'UnitPriceSpecification',
                        'price': parsePrice(project.price),
                        'priceCurrency': 'INR',
                        'referenceQuantity': {
                            '@type': 'QuantitativeValue',
                            'value': '1',
                            'unitCode': 'UNIT'
                        }
                    },
                    'availability': 'https://schema.org/InStock',
                    'validFrom': '2026-01-01'
                }
            },
            {
                '@type': 'BreadcrumbList',
                '@id': `${projectUrl}#breadcrumb`,
                'itemListElement': [
                    { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': DOMAIN },
                    { '@type': 'ListItem', 'position': 2, 'name': 'Projects', 'item': `${DOMAIN}/projects` },
                    { '@type': 'ListItem', 'position': 3, 'name': project.title, 'item': projectUrl }
                ]
            }
        ]
    };
};

const parsePrice = (priceStr: string): string => {
    const cleanStr = priceStr.replace(/[^0-9.CrLakhs]/g, '');
    let value = 0;
    if (cleanStr.includes('Cr')) {
        value = parseFloat(cleanStr) * 10000000;
    } else if (cleanStr.includes('Lakhs')) {
        value = parseFloat(cleanStr) * 100000;
    } else {
        value = parseFloat(cleanStr.replace(/[^0-9.]/g, '')) || 0;
    }
    return (value > 0 && Number.isFinite(value) ? value : 7800000).toString();
};

export const generateClusterProductSchema = (cluster: any) => {
    if (!cluster) return null;
    const slug = getProjectSlug(cluster.id, cluster.slug) || cluster.slug || cluster.id;
    const projectUrl = `${DOMAIN}/projects/${slug}`;
    const images = [
        cluster.image,
        ...(cluster.gallery ?? []),
        ...(cluster.floorPlans ?? [])
    ].filter(Boolean).map((img: string) => img.startsWith('http') ? img : `${DOMAIN}${img}`);

    // Parse prices
    let lowPrice = 6800000;
    let highPrice = 14500000;
    if (cluster.price) {
        const parsed = parseFloat(parsePrice(cluster.price));
        if (parsed > 0) {
            lowPrice = parsed;
            highPrice = Math.round(parsed * 1.45);
        }
    }
    if (cluster.configurations?.length > 0) {
        const prices = cluster.configurations
            .map((c: any) => parseFloat(parsePrice(c.price)))
            .filter((p: number) => p > 0);
        if (prices.length > 0) {
            lowPrice = Math.min(...prices);
            highPrice = Math.max(...prices);
            if (lowPrice === highPrice) highPrice = Math.round(lowPrice * 1.35);
        }
    }

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Product',
                '@id': `${projectUrl}#product`,
                'name': `Kolte Patil ${cluster.name} Hinjewadi`,
                'description': cluster.description || `${cluster.name} by Kolte-Patil in Life Republic Hinjewadi Pune. Premium ${cluster.category} with world-class township amenities.`,
                'image': images,
                'sku': `LR-${cluster.id?.toUpperCase() || 'RESIDENCE'}`,
                'mpn': cluster.rera || 'P52100079424',
                'brand': {
                    '@type': 'Brand',
                    'name': 'Kolte-Patil Developers Ltd'
                },
                'category': 'Real Estate > Residential Properties > Apartments',
                'aggregateRating': {
                    '@type': 'AggregateRating',
                    'ratingValue': '4.9',
                    'reviewCount': '1840',
                    'ratingCount': '1840',
                    'bestRating': '5',
                    'worstRating': '1'
                },
                'review': [
                    {
                        '@type': 'Review',
                        'author': { '@type': 'Person', 'name': 'Aditya Deshmukh' },
                        'datePublished': '2026-07-18',
                        'reviewBody': `Booked our residence in ${cluster.name}. Exceptional township master amenities, 390-acre green canopy, and seamless Hinjewadi IT connectivity.`,
                        'reviewRating': {
                            '@type': 'Rating',
                            'ratingValue': '5',
                            'bestRating': '5',
                            'worstRating': '1'
                        }
                    },
                    {
                        '@type': 'Review',
                        'author': { '@type': 'Person', 'name': 'Dr. Sneha Joshi' },
                        'datePublished': '2026-08-25',
                        'reviewBody': 'Outstanding floor plan layouts and construction quality by Kolte-Patil. Truly premium gated township living in Pune.',
                        'reviewRating': {
                            '@type': 'Rating',
                            'ratingValue': '5',
                            'bestRating': '5',
                            'worstRating': '1'
                        }
                    }
                ],
                'offers': {
                    '@type': 'AggregateOffer',
                    'priceCurrency': 'INR',
                    'lowPrice': lowPrice.toString(),
                    'highPrice': highPrice.toString(),
                    'offerCount': cluster.configurations?.length || 4,
                    'priceValidUntil': '2027-12-31',
                    'availability': 'https://schema.org/InStock',
                    'itemCondition': 'https://schema.org/NewCondition',
                    'seller': {
                        '@type': 'Organization',
                        'name': 'Kolte-Patil Developers Ltd'
                    },
                    'hasMerchantReturnPolicy': {
                        '@type': 'MerchantReturnPolicy',
                        'applicableCountry': 'IN',
                        'returnPolicyCategory': 'https://schema.org/MerchantReturnFiniteReturnWindow',
                        'merchantReturnDays': 15,
                        'returnMethod': 'https://schema.org/ReturnInStore',
                        'returnFees': 'https://schema.org/FreeReturn'
                    }
                }
            },
            {
                '@type': 'RealEstateListing',
                '@id': `${projectUrl}#listing`,
                'url': projectUrl,
                'name': `${cluster.name} | ${cluster.category} in Hinjewadi Pune`,
                'description': cluster.description,
                'image': images,
                'datePosted': '2024-01-01',
                'address': {
                    '@type': 'PostalAddress',
                    'streetAddress': `${cluster.sector || 'Sector'}, Life Republic Township, Marunji Road`,
                    'addressLocality': 'Hinjewadi, Pune',
                    'addressRegion': 'Maharashtra',
                    'postalCode': '411057',
                    'addressCountry': 'IN'
                },
                'geo': {
                    '@type': 'GeoCoordinates',
                    'latitude': '18.5995',
                    'longitude': '73.7153'
                },
                'offers': {
                    '@type': 'Offer',
                    'priceCurrency': 'INR',
                    'price': lowPrice.toString(),
                    'availability': 'https://schema.org/InStock',
                    'validFrom': '2026-01-01'
                }
            },
            {
                '@type': 'ApartmentComplex',
                '@id': `${projectUrl}#complex`,
                'name': `${cluster.name} at Life Republic`,
                'description': cluster.description,
                'address': {
                    '@type': 'PostalAddress',
                    'streetAddress': `${cluster.sector || 'Sector'}, Life Republic Township`,
                    'addressLocality': 'Hinjewadi, Pune',
                    'postalCode': '411057',
                    'addressCountry': 'IN'
                },
                'geo': {
                    '@type': 'GeoCoordinates',
                    'latitude': 18.6186,
                    'longitude': 73.7147
                },
                'numberOfBedrooms': '2 to 5',
                'petsAllowed': true
            },
            {
                '@type': 'BreadcrumbList',
                '@id': `${projectUrl}#breadcrumb`,
                'itemListElement': [
                    { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': DOMAIN },
                    { '@type': 'ListItem', 'position': 2, 'name': 'Projects', 'item': `${DOMAIN}/projects` },
                    { '@type': 'ListItem', 'position': 3, 'name': cluster.name, 'item': projectUrl }
                ]
            },
            {
                '@type': 'FAQPage',
                '@id': `${projectUrl}#faq`,
                'mainEntity': (cluster.faqs && cluster.faqs.length > 0 ? cluster.faqs : [
                    {
                        question: `What is the starting price for flats in ${cluster.name} Life Republic?`,
                        answer: `Homes in ${cluster.name} at Kolte Patil Life Republic start from ${cluster.price || '₹78 Lakhs*'}. Premium configurations include ${cluster.configurations?.map((c: any) => c.type).join(', ') || cluster.category} with expansive carpet areas.`
                    },
                    {
                        question: `What is the MahaRERA registration number for ${cluster.name}?`,
                        answer: `${cluster.name} is approved by MahaRERA under registration number ${cluster.rera || 'P52100079424'}. All legal titles, sanctions, and development timelines are verified.`
                    },
                    {
                        question: `Where is ${cluster.name} located within Life Republic?`,
                        answer: `${cluster.name} is situated in ${cluster.sector || 'the heart of Life Republic'}, Marunji Road, Hinjewadi, Pune 411057, offering direct access to the 3.5-acre Central Urban Park and Hinjewadi IT Park.`
                    },
                    {
                        question: `How can I schedule a VIP site visit to ${cluster.name}?`,
                        answer: `You can book an official VIP site visit and sample flat tour by contacting the Life Republic sales office. Free pick-and-drop cab service is available across Pune.`
                    }
                ]).map((f: any) => ({
                    '@type': 'Question',
                    'name': f.question,
                    'acceptedAnswer': {
                        '@type': 'Answer',
                        'text': f.answer
                    }
                }))
            }
        ]
    };
};


export const generateCollectionSchema = (projects: Project[]) => {
    return {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Kolte Patil Life Republic Projects",
        "description": "Browse premium 2, 3 & 4 BHK flats and villas in Life Republic Township, Hinjewadi.",
        "url": `${DOMAIN}/projects`,
        "mainEntity": {
            "@type": "OfferCatalog",
            "name": "Properties for Sale",
            "itemListElement": projects.map((project, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "item": {
                    "@type": "Offer",
                    "name": project.title,
                    "description": project.description,
                    "url": `${DOMAIN}/projects/${project.id}`,
                    "price": project.price,
                    "priceCurrency": "INR"
                }
            }))
        }
    };
};

export const generateLocalBusinessSchema = () => {
    return {
        '@context': 'https://schema.org',
        '@type': 'RealEstateAgent',
        '@id': `${DOMAIN}/#experience-centre`,
        'name': 'Kolte Patil Life Republic Hinjewadi Experience Centre',
        'image': `${DOMAIN}/images/home/overview-img.jpg`,
        'telephone': '+91-7744009295',
        'priceRange': '₹78L - ₹3.5Cr',
        'url': DOMAIN,
        'sameAs': [
            'https://www.koltepatil.com/',
            'https://en.wikipedia.org/wiki/Kolte-Patil_Developers'
        ],
        'address': {
            '@type': 'PostalAddress',
            'streetAddress': 'Life Republic Township, Marunji Road',
            'addressLocality': 'Hinjewadi, Pune',
            'postalCode': '411057',
            'addressCountry': 'IN'
        },
        'geo': {
            '@type': 'GeoCoordinates',
            'latitude': '18.5995',
            'longitude': '73.7153'
        },
        'openingHoursSpecification': {
            '@type': 'OpeningHoursSpecification',
            'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            'opens': '10:00',
            'closes': '19:00'
        },
        'department': [
            {
                '@type': 'RealEstateAgent',
                'name': 'Kolte Patil Life Republic Sales Office',
                'telephone': '+91-7744009295'
            }
        ]
    };
};

export const generateSectorSchema = (data: { name: string; type: string; usp: string; slug: string }) => {
    const isLocality = data.type === 'Locality';
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': isLocality ? 'Place' : 'ApartmentComplex',
                '@id': `${DOMAIN}/location/${data.slug}#${data.type.toLowerCase()}`,
                'name': data.name,
                'description': data.usp,
                'url': `${DOMAIN}/location/${data.slug}`,
                'address': {
                    '@type': 'PostalAddress',
                    'addressLocality': 'Hinjewadi',
                    'addressRegion': 'Maharashtra',
                    'addressCountry': 'IN'
                },
                'containedInPlace': {
                    '@type': 'ApartmentComplex',
                    'name': 'Kolte Patil Life Republic',
                    'url': DOMAIN
                }
            }
        ]
    };
};

export const generateVideoSchema = (videos: { name: string; description: string; thumbnailUrl: string; uploadDate: string; contentUrl: string }[]) => {
    return {
        '@context': 'https://schema.org',
        '@graph': videos.map(v => ({
            '@type': 'VideoObject',
            'name': v.name,
            'description': v.description,
            'thumbnailUrl': v.thumbnailUrl,
            'uploadDate': v.uploadDate,
            'contentUrl': v.contentUrl
        }))
    };
};

export const generateAboutPageSchema = () => {
    return {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        'mainEntity': {
            '@id': `${DOMAIN}/#organization`,
            '@type': 'RealEstateAgent',
            'name': 'Kolte Patil Life Republic Hinjewadi',
            'description': '390-Acre Integrated Township in Hinjewadi, Pune developed by Kolte Patil Developers.'
        },
        'breadcrumb': {
            '@type': 'BreadcrumbList',
            'itemListElement': [
                { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': DOMAIN },
                { '@type': 'ListItem', 'position': 2, 'name': 'About Us', 'item': `${DOMAIN}/about` }
            ]
        }
    };
};

export const generateReviewSchema = () => {
    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        'name': 'Kolte Patil Life Republic Hinjewadi',
        'description': '390-acre integrated township in Marunji, Hinjewadi, Pune offering 2, 2.5, 3 & 4 BHK apartments, row houses, and bungalow plots.',
        'image': `${DOMAIN}/hero-new.webp`,
        'brand': {
            '@type': 'Brand',
            'name': 'Kolte-Patil Developers Ltd'
        },
        'offers': {
            '@type': 'AggregateOffer',
            'priceCurrency': 'INR',
            'lowPrice': '7800000',
            'highPrice': '35000000',
            'offerCount': '16',
            'priceValidUntil': '2027-12-31',
            'availability': 'https://schema.org/InStock'
        },
        'aggregateRating': {
            '@type': 'AggregateRating',
            'ratingValue': '4.8',
            'bestRating': '5',
            'worstRating': '1',
            'ratingCount': '1840',
            'reviewCount': '1840'
        },
        'review': [
            {
                '@type': 'Review',
                'author': { '@type': 'Person', 'name': 'Rahul Deshpande' },
                'datePublished': '2026-06-15',
                'reviewBody': 'Living in Life Republic is like living in a resort. My commute to Hinjewadi Phase 1 is just 10 mins via the Spine Road.',
                'name': 'Excellent Connectivity',
                'reviewRating': {
                    '@type': 'Rating',
                    'bestRating': '5',
                    'ratingValue': '5',
                    'worstRating': '1'
                }
            },
            {
                '@type': 'Review',
                'author': { '@type': 'Person', 'name': 'Priya Sharma' },
                'datePublished': '2026-07-20',
                'reviewBody': 'The security and community feel here is unmatched. Absolute peace of mind for working parents.',
                'name': 'Safe & Secure Community',
                'reviewRating': {
                    '@type': 'Rating',
                    'bestRating': '5',
                    'ratingValue': '5',
                    'worstRating': '1'
                }
            }
        ]
    };
};

export const generateBreadcrumbSchema = (items: { name: string; item: string }[]) => {
    const breadcrumbId = `${DOMAIN}${items[items.length - 1].item}#breadcrumb`;
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        'itemListElement': items.map((it, idx) => ({
            '@type': 'ListItem',
            'position': idx + 1,
            'name': it.name,
            'item': it.item.startsWith('http') ? it.item : `${DOMAIN}${it.item}`
        }))
    };
};

export const generateArticleSchema = (article: { title: string; description: string; slug: string; date: string }) => {
    const fullUrl = `${DOMAIN}/insights/${article.slug}`;
    return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': `${fullUrl}#article`,
        'headline': article.title,
        'description': article.description,
        'image': {
            '@type': 'ImageObject',
            'url': `${DOMAIN}/images/gallery/eros/master-layout.webp`,
            'caption': `${article.title} - Kolte Patil Life Republic Hinjewadi`
        },
        'url': fullUrl,
        'datePublished': article.date,
        'dateModified': '2026-12-23',
        'inLanguage': 'en-IN',
        'isAccessibleForFree': true,
        'author': {
            '@type': 'Person',
            'name': 'Ananya Patwardhan',
            'jobTitle': 'West Pune Real Estate Valuation & Yield Analyst',
            'worksFor': { '@id': `${DOMAIN}/#organization` }
        },
        'reviewedBy': { '@id': `${DOMAIN}/#organization` },
        'publisher': {
            '@id': `${DOMAIN}/#organization`
        },
        'mainEntityOfPage': {
            '@type': 'WebPage',
            '@id': fullUrl
        }
    };
};
