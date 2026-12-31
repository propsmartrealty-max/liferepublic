import { GlobalErrorBoundary } from './components/ui/GlobalErrorBoundary';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Suspense, lazy, startTransition, useEffect, useState } from 'react';
import Home from './pages/Home';

const ROUTE_IMPORTS = {
  Projects: () => import('./pages/Projects'),
  Amenities: () => import('./pages/Amenities').then((m: any) => ({ default: m.Amenities || m.default })),
  Contact: () => import('./pages/Contact').then((m: any) => ({ default: m.Contact || m.default })),
  ProjectDetails: () => import('./pages/ProjectDetails'),
  About: () => import('./pages/About').then((m: any) => ({ default: m.About || m.default })),
  LocationHighlights: () => import('./pages/LocationHighlights').then((m: any) => ({ default: m.LocationHighlights || m.default })),
  Lifestyle: () => import('./pages/Lifestyle').then((m: any) => ({ default: m.Lifestyle || m.default })),
  TwoBHK: () => import('./pages/landing/TwoBHK').then((m: any) => ({ default: m.TwoBHK || m.default })),
  ThreeBHK: () => import('./pages/landing/ThreeBHK').then((m: any) => ({ default: m.ThreeBHK || m.default })),
  FourBHK: () => import('./pages/landing/FourBHK').then((m: any) => ({ default: m.FourBHK || m.default })),
  PuneTypologyHub: () => import('./pages/landing/PuneTypologyHub').then((m: any) => ({ default: m.PuneTypologyHub || m.default })),
  NRICorner: () => import('./pages/NRICorner').then((m: any) => ({ default: m.NRICorner || m.default })),
  Testimonials: () => import('./pages/Testimonials').then((m: any) => ({ default: m.Testimonials || m.default })),
  TownshipGuide: () => import('./pages/TownshipGuide').then((m: any) => ({ default: m.TownshipGuide || m.default })),
  MediaCenter: () => import('./pages/MediaCenter').then((m: any) => ({ default: m.MediaCenter || m.default })),
  BlogPostPage: () => import('./pages/BlogPost').then((m: any) => ({ default: m.BlogPostPage || m.default })),
  ConnectivityHub: () => import('./pages/ConnectivityHub').then((m: any) => ({ default: m.ConnectivityHub || m.default })),
  TownshipIntelligence: () => import('./pages/TownshipIntelligence').then((m: any) => ({ default: m.TownshipIntelligence || m.default })),
  HyperLocalLanding: () => import('./pages/HyperLocalLanding').then((m: any) => ({ default: m.HyperLocalLanding || m.default })),
  NRIInvestmentHub: () => import('./pages/NRIInvestmentHub').then((m: any) => ({ default: m.NRIInvestmentHub || m.default })),
  ITProfessionalsHub: () => import('./pages/ITProfessionalsHub').then((m: any) => ({ default: m.ITProfessionalsHub || m.default })),
  Sustainability: () => import('./pages/Sustainability').then((m: any) => ({ default: m.Sustainability || m.default })),
  CommunityForum: () => import('./pages/CommunityForum').then((m: any) => ({ default: m.CommunityForum || m.default })),
  LocationLanding: () => import('./pages/LocationLanding').then((m: any) => ({ default: m.LocationLanding || m.default })),
  Insights: () => import('./pages/Insights'),
  Article: () => import('./pages/Article'),
  LocationsDirectory: () => import('./pages/LocationsDirectory'),
  NotFound: () => import('./pages/NotFound').then((m: any) => ({ default: m.NotFound || m.default })),
  HTMLSitemap: () => import('./pages/HTMLSitemap'),
  InsightsLanding: () => import('./pages/InsightsLanding').then((m: any) => ({ default: m.InsightsLanding || m.default })),
  InsightDetail: () => import('./pages/InsightDetail').then((m: any) => ({ default: m.InsightDetail || m.default })),
  SiloLanding: () => import('./pages/SiloLanding').then((m: any) => ({ default: m.SiloLanding || m.default })),
  FAQHub: () => import('./pages/FAQHub').then((m: any) => ({ default: m.FAQHub || m.default })),
  ProjectFAQDetail: () => import('./pages/ProjectFAQDetail').then((m: any) => ({ default: m.ProjectFAQDetail || m.default })),
  ArtifactsHub: () => import('./pages/ArtifactsHub').then((m: any) => ({ default: m.ArtifactsHub || m.default })),
  ArtifactDetail: () => import('./pages/ArtifactDetail').then((m: any) => ({ default: m.ArtifactDetail || m.default })),
  PrivacyPolicy: () => import('./pages/legal/PrivacyPolicy').then((m: any) => ({ default: m.PrivacyPolicy || m.default })),
  TermsOfService: () => import('./pages/legal/TermsOfService').then((m: any) => ({ default: m.TermsOfService || m.default })),
  Disclaimer: () => import('./pages/legal/Disclaimer').then((m: any) => ({ default: m.Disclaimer || m.default })),
  EditorialPolicy: () => import('./pages/EditorialPolicy').then((m: any) => ({ default: m.EditorialPolicy || m.default })),
  SalesOffice: () => import('./pages/SalesOffice').then((m: any) => ({ default: m.SalesOffice || m.default })),
  KoltePatilPunePortfolio: () => import('./pages/KoltePatilPunePortfolio'),
  PuneInfrastructureHub: () => import('./pages/PuneInfrastructureHub'),
  LeadsPortal: () => import('./pages/LeadsPortal'),
} as const;

const STATIC_LOCATION_LANDING_PATHS = new Set([
  '/location/flats-near-hinjewadi',
  '/location/flats-near-tathawade',
  '/location/flats-near-punawale',
  '/location/flats-near-wakad',
  '/location/flats-near-marunji',
]);

/** Preloads the matching lazy page chunk before client hydration so SSR markup is never replaced by Suspense fallback. */
export async function preloadRouteForPath(rawPath: string): Promise<void> {
  const path = (rawPath || '/').toLowerCase().replace(/\/+$/, '') || '/';
  if (path === '/') return;
  if (path === '/projects' || path === '/row-houses-in-life-republic' || path === '/plots-in-hinjewadi' || path === '/luxury-villas-near-hinjewadi') return void await ROUTE_IMPORTS.Projects();
  if (path.startsWith('/projects/') || path.startsWith('/project/')) return void await ROUTE_IMPORTS.ProjectDetails();
  if (path === '/artifacts') return void await ROUTE_IMPORTS.ArtifactsHub();
  if (path.startsWith('/artifacts/')) return void await ROUTE_IMPORTS.ArtifactDetail();
  if (path === '/faqs') return void await ROUTE_IMPORTS.FAQHub();
  if (path.startsWith('/faqs/')) return void await ROUTE_IMPORTS.ProjectFAQDetail();
  if (path === '/media-center') return void await ROUTE_IMPORTS.MediaCenter();
  if (path.startsWith('/media-center/')) return void await ROUTE_IMPORTS.BlogPostPage();
  if (path === '/market-reports') return void await ROUTE_IMPORTS.Insights();
  if (path.startsWith('/market-reports/')) return void await ROUTE_IMPORTS.Article();
  if (path === '/insights') return void await ROUTE_IMPORTS.InsightsLanding();
  if (path.startsWith('/insights/')) return void await ROUTE_IMPORTS.InsightDetail();
  if (path === '/locations-directory') return void await ROUTE_IMPORTS.LocationsDirectory();
  if (path === '/search' || path.startsWith('/search/') || path.startsWith('/s/')) return void await ROUTE_IMPORTS.SiloLanding();
  if (STATIC_LOCATION_LANDING_PATHS.has(path)) return void await ROUTE_IMPORTS.LocationLanding();
  if (path.startsWith('/location/')) return void await ROUTE_IMPORTS.HyperLocalLanding();
  if (path === '/sitemap') return void await ROUTE_IMPORTS.HTMLSitemap();
  if (path === '/township-guide') return void await ROUTE_IMPORTS.TownshipGuide();
  if (path === '/amenities') return void await ROUTE_IMPORTS.Amenities();
  if (path === '/contact') return void await ROUTE_IMPORTS.Contact();
  if (path === '/life-republic-sales-office-hinjewadi') return void await ROUTE_IMPORTS.SalesOffice();
  if (path === '/about') return void await ROUTE_IMPORTS.About();
  if (path === '/location') return void await ROUTE_IMPORTS.LocationHighlights();
  if (path === '/connectivity') return void await ROUTE_IMPORTS.ConnectivityHub();
  if (path === '/2-bhk-flats-in-hinjewadi') return void await ROUTE_IMPORTS.TwoBHK();
  if (path === '/3-bhk-flats-in-hinjewadi') return void await ROUTE_IMPORTS.ThreeBHK();
  if (path === '/4-bhk-flats-in-hinjewadi') return void await ROUTE_IMPORTS.FourBHK();
  if (path === '/2-bhk-flats-in-pune' || path === '/3-bhk-flats-in-pune' || path === '/4-bhk-flats-in-pune') return void await ROUTE_IMPORTS.PuneTypologyHub();
  if (path === '/nri-corner') return void await ROUTE_IMPORTS.NRICorner();
  if (path === '/nri-investment-guide') return void await ROUTE_IMPORTS.NRIInvestmentHub();
  if (path === '/it-professionals-hinjewadi') return void await ROUTE_IMPORTS.ITProfessionalsHub();
  if (path === '/township-intelligence') return void await ROUTE_IMPORTS.TownshipIntelligence();
  if (path === '/testimonials') return void await ROUTE_IMPORTS.Testimonials();
  if (path === '/lifestyle') return void await ROUTE_IMPORTS.Lifestyle();
  if (path === '/sustainability') return void await ROUTE_IMPORTS.Sustainability();
  if (path === '/community-hub') return void await ROUTE_IMPORTS.CommunityForum();
  if (path === '/privacy-policy') return void await ROUTE_IMPORTS.PrivacyPolicy();
  if (path === '/terms-of-service') return void await ROUTE_IMPORTS.TermsOfService();
  if (path === '/disclaimer') return void await ROUTE_IMPORTS.Disclaimer();
  if (path === '/editorial-policy') return void await ROUTE_IMPORTS.EditorialPolicy();
  if (path === '/kolte-patil-projects-pune') return void await ROUTE_IMPORTS.KoltePatilPunePortfolio();
  if (path === '/pune-real-estate-infrastructure') return void await ROUTE_IMPORTS.PuneInfrastructureHub();
  if (path === '/crm-leads') return void await ROUTE_IMPORTS.LeadsPortal();
  await ROUTE_IMPORTS.NotFound();
}

// Route-Level Code Splitting (Reduces initial JS bundle by 80%+ for Google Core Web Vitals)
const Projects = lazy(ROUTE_IMPORTS.Projects);
const Amenities = lazy(ROUTE_IMPORTS.Amenities);
const Contact = lazy(ROUTE_IMPORTS.Contact);
const ProjectDetails = lazy(ROUTE_IMPORTS.ProjectDetails);
const About = lazy(ROUTE_IMPORTS.About);
const LocationHighlights = lazy(ROUTE_IMPORTS.LocationHighlights);
const Lifestyle = lazy(ROUTE_IMPORTS.Lifestyle);
const TwoBHK = lazy(ROUTE_IMPORTS.TwoBHK);
const ThreeBHK = lazy(ROUTE_IMPORTS.ThreeBHK);
const FourBHK = lazy(ROUTE_IMPORTS.FourBHK);
const PuneTypologyHub: React.ComponentType<{ bhk: '2bhk' | '3bhk' | '4bhk' }> = lazy(ROUTE_IMPORTS.PuneTypologyHub);
const NRICorner = lazy(ROUTE_IMPORTS.NRICorner);
const Testimonials = lazy(ROUTE_IMPORTS.Testimonials);
const TownshipGuide = lazy(ROUTE_IMPORTS.TownshipGuide);
const MediaCenter = lazy(ROUTE_IMPORTS.MediaCenter);
const BlogPostPage = lazy(ROUTE_IMPORTS.BlogPostPage);
const ConnectivityHub = lazy(ROUTE_IMPORTS.ConnectivityHub);
const TownshipIntelligence = lazy(ROUTE_IMPORTS.TownshipIntelligence);
const HyperLocalLanding = lazy(ROUTE_IMPORTS.HyperLocalLanding);
const NRIInvestmentHub = lazy(ROUTE_IMPORTS.NRIInvestmentHub);
const ITProfessionalsHub = lazy(ROUTE_IMPORTS.ITProfessionalsHub);
const Sustainability = lazy(ROUTE_IMPORTS.Sustainability);
const CommunityForum = lazy(ROUTE_IMPORTS.CommunityForum);
const LocationLanding: React.ComponentType<any> = lazy(ROUTE_IMPORTS.LocationLanding);
const Insights = lazy(ROUTE_IMPORTS.Insights);
const Article = lazy(ROUTE_IMPORTS.Article);
const LocationsDirectory = lazy(ROUTE_IMPORTS.LocationsDirectory);
const NotFound = lazy(ROUTE_IMPORTS.NotFound);
const HTMLSitemap = lazy(ROUTE_IMPORTS.HTMLSitemap);
const InsightsLanding = lazy(ROUTE_IMPORTS.InsightsLanding);
const InsightDetail = lazy(ROUTE_IMPORTS.InsightDetail);
const SiloLanding = lazy(ROUTE_IMPORTS.SiloLanding);
const FAQHub = lazy(ROUTE_IMPORTS.FAQHub);
const ProjectFAQDetail = lazy(ROUTE_IMPORTS.ProjectFAQDetail);
const ArtifactsHub = lazy(ROUTE_IMPORTS.ArtifactsHub);
const ArtifactDetail = lazy(ROUTE_IMPORTS.ArtifactDetail);
const PrivacyPolicy = lazy(ROUTE_IMPORTS.PrivacyPolicy);
const TermsOfService = lazy(ROUTE_IMPORTS.TermsOfService);
const Disclaimer = lazy(ROUTE_IMPORTS.Disclaimer);
const EditorialPolicy = lazy(ROUTE_IMPORTS.EditorialPolicy);
const SalesOffice = lazy(ROUTE_IMPORTS.SalesOffice);
const KoltePatilPunePortfolio = lazy(ROUTE_IMPORTS.KoltePatilPunePortfolio);
const PuneInfrastructureHub = lazy(ROUTE_IMPORTS.PuneInfrastructureHub);
const LeadsPortal = lazy(ROUTE_IMPORTS.LeadsPortal);


// Deferred overlay components — mounted post-hydration without blocking initial paint
const CookieConsent = lazy(() => import('./components/ui/CookieConsent').then((m: any) => ({ default: m.CookieConsent })));
const CustomCursor = lazy(() => import('./components/ui/CustomCursor').then((m: any) => ({ default: m.CustomCursor })));

import { Layout } from './components/layout/Layout';
import { ScrollToTop } from './components/layout/ScrollToTop';

export const PageLoader = () => (
  <div
    aria-hidden="true"
    className="fixed top-0 left-0 right-0 h-1 bg-accent/80 animate-pulse z-[1000] pointer-events-none"
  />
);

function App() {
  const location = useLocation();
  const [mountOverlays, setMountOverlays] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem('lr_entry_page')) {
      sessionStorage.setItem('lr_entry_page', window.location.pathname);
    }
    if ('modelContext' in navigator) {
      void import('./utils/webmcp').then((m) => m.registerWebMcpTools());
    }
    const activateOverlays = () => {
      startTransition(() => {
        setIsFinePointer(window.matchMedia('(pointer: fine)').matches);
        setMountOverlays(true);
      });
    };
    const evts = ['scroll', 'pointerdown', 'keydown', 'mousemove'] as const;
    evts.forEach((evt) => window.addEventListener(evt, activateOverlays, { once: true, passive: true }));
    const timer = window.setTimeout(activateOverlays, 8000);
    return () => {
      window.clearTimeout(timer);
      evts.forEach((evt) => window.removeEventListener(evt, activateOverlays));
    };
  }, []);

  return (
    <>
      <GlobalErrorBoundary>
      {mountOverlays && (
        <Suspense fallback={null}>
          {isFinePointer && <CustomCursor />}
          <CookieConsent />
        </Suspense>
      )}
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
          <Routes location={location} key={location.pathname}>
            {/* Public Routes */}
            <Route path="/" element={
              <Layout ariaLabel="Kolte Patil Life Republic Township Hinjewadi">
                <Home />
              </Layout>
            } />
            <Route path="/projects" element={
              <Layout ariaLabel="Kolte Patil Life Republic Township Hinjewadi Gallery">
                <Projects />
              </Layout>
            } />
            <Route path="/projects/sector-r17b-life-republic" element={<Navigate to="/projects/kolte-patil-life-republic-nora-bungalow-plots-hinjewadi" replace />} />
            <Route path="/projects/sector-r2-life-republic" element={<Navigate to="/location/sector-r2-life-republic" replace />} />
            <Route path="/roi-calculator" element={<Navigate to="/artifacts/kolte-patil-life-republic-rental-yield-capital-appreciation-model" replace />} />
            <Route path="/connectivity-hub" element={<Navigate to="/connectivity" replace />} />
            <Route path="/projects/:id" element={
              <Layout ariaLabel="Kolte Patil Life Republic Township Project Monograph">
                <ProjectDetails />
              </Layout>
            } />
            <Route path="/project/:id" element={
              <Layout ariaLabel="Kolte Patil Life Republic Township Project Monograph">
                <ProjectDetails />
              </Layout>
            } />
            <Route path="/amenities" element={
              <Layout ariaLabel="Kolte Patil Life Republic Township Amenities">
                <Amenities />
              </Layout>
            } />
            <Route path="/contact" element={
              <Layout ariaLabel="Contact Kolte Patil Life Republic">
              <Contact />
            </Layout>
          } />
          <Route path="/life-republic-sales-office-hinjewadi" element={
            <Layout ariaLabel="Life Republic Sales Office or Main Office Mulshi">
              <SalesOffice />
            </Layout>
          } />
          <Route path="/sales-office" element={<Navigate to="/life-republic-sales-office-hinjewadi" replace />} />
          <Route path="/life-republic-sales-office" element={<Navigate to="/life-republic-sales-office-hinjewadi" replace />} />
          <Route path="/about" element={
            <Layout ariaLabel="About Kolte Patil Life Republic">
              <About />
            </Layout>
          } />

          <Route path="/location" element={
            <Layout ariaLabel="Hinjewadi Location Guide & Strategic Infrastructure">
              <LocationHighlights />
            </Layout>
          } />
          <Route path="/connectivity" element={
            <Layout ariaLabel="Life Republic Connectivity & Infrastructure">
              <ConnectivityHub />
            </Layout>
          } />

          {/* Micro-Landing Pages */}
          <Route path="/2-bhk-flats-in-hinjewadi" element={
            <Layout ariaLabel="2 BHK Flats in Hinjewadi">
              <TwoBHK />
            </Layout>
          } />
          <Route path="/3-bhk-flats-in-hinjewadi" element={
            <Layout ariaLabel="3 BHK Flats in Hinjewadi">
              <ThreeBHK />
            </Layout>
          } />
          <Route path="/4-bhk-flats-in-hinjewadi" element={
            <Layout ariaLabel="4 BHK Flats in Hinjewadi">
              <FourBHK />
            </Layout>
          } />
          <Route path="/2-bhk-flats-in-pune" element={
            <Layout ariaLabel="2 BHK Flats in Pune Across 67 Micro-Markets">
              <PuneTypologyHub bhk="2bhk" />
            </Layout>
          } />
          <Route path="/3-bhk-flats-in-pune" element={
            <Layout ariaLabel="3 BHK Flats in Pune Across 67 Micro-Markets">
              <PuneTypologyHub bhk="3bhk" />
            </Layout>
          } />
          <Route path="/4-bhk-flats-in-pune" element={
            <Layout ariaLabel="4 BHK Flats & Villas in Pune Across 67 Micro-Markets">
              <PuneTypologyHub bhk="4bhk" />
            </Layout>
          } />
          <Route path="/4bhk-flats-hinjewadi" element={<Navigate to="/4-bhk-flats-in-hinjewadi" replace />} />
          <Route path="/location-highlights" element={<Navigate to="/location" replace />} />
          <Route path="/row-houses-in-life-republic" element={
            <Layout ariaLabel="Row Houses in Life Republic">
              <Projects
                title="Row Houses in Kolte Patil Life Republic | 24K Espada & Villas"
                description="Explore 4 & 5 BHK luxury row houses in Kolte Patil Life Republic Hinjewadi. Featuring 24K Espada & Sound of Soul with private lawns from ₹3.40 Cr*."
                keywords="row houses in life republic, 24k espada life republic, row houses in hinjewadi, kolte patil row houses pune"
                canonical="/row-houses-in-life-republic"
                heading="Luxury Row Houses in Kolte Patil Life Republic"
                subheading="Ultra-luxury 4 & 5 BHK row houses with private gardens, club privileges & gated township security in Sector R31."
                filterCategory="row-houses"
              />
            </Layout>
          } />
          <Route path="/plots-in-hinjewadi" element={
            <Layout ariaLabel="Plots in Hinjewadi">
              <Projects
                title="Bungalow Plots in Hinjewadi | Nora at Life Republic Pune"
                description="NA bungalow plots in Hinjewadi Pune at Nora Sector R17B, Kolte Patil Life Republic. RERA approved 1500-4000 sq.ft gated plots from ₹1.80 Cr*."
                keywords="plots in hinjewadi, nora life republic plots, na bungalow plots hinjewadi pune, kolte patil plots"
                canonical="/plots-in-hinjewadi"
                heading="Gated Bungalow Plots in Hinjewadi"
                subheading="Infrastructure-ready NA residential plots at Nora Sector R17B inside the 390-acre Life Republic township."
                filterCategory="plots"
              />
            </Layout>
          } />
          <Route path="/luxury-villas-near-hinjewadi" element={
            <Layout ariaLabel="Luxury Villas near Hinjewadi">
              <Projects
                title="Luxury Villas in Hinjewadi | 24K Espada Life Republic Pune"
                description="Discover bespoke 4 & 5 BHK luxury villas near Hinjewadi IT Park at Kolte Patil Life Republic. Exclusive 24K estates with private decks & gardens."
                keywords="luxury villas near hinjewadi, villas in life republic, 24k espada villas pune, kolte patil villas"
                canonical="/luxury-villas-near-hinjewadi"
                heading="Signature Luxury Villas near Hinjewadi"
                subheading="Independent 4 & 5 BHK luxury villas and estates in Kolte Patil Life Republic Hinjewadi."
                filterCategory="villas"
              />
            </Layout>
          } />

          {/* Location SEO Landing Pages */}
          <Route path="/location/flats-near-hinjewadi" element={
            <Layout ariaLabel="Flats near Hinjewadi Phase 1">
              <LocationLanding
                locationName="Hinjewadi Phase 1"
                distance="5 mins"
                commuteTime="10 mins"
                slug="flats-near-hinjewadi"
              />
            </Layout>
          } />
          <Route path="/location/flats-near-tathawade" element={
            <Layout ariaLabel="Flats near Tathawade">
              <LocationLanding
                locationName="Tathawade"
                distance="10 mins"
                commuteTime="15 mins"
                slug="flats-near-tathawade"
              />
            </Layout>
          } />
          <Route path="/location/flats-near-punawale" element={
            <Layout ariaLabel="Flats near Punawale">
              <LocationLanding
                locationName="Punawale"
                distance="7 mins"
                commuteTime="12 mins"
                slug="flats-near-punawale"
              />
            </Layout>
          } />
          <Route path="/location/flats-near-wakad" element={
            <Layout ariaLabel="Flats near Wakad Hinjewadi Road">
              <LocationLanding
                locationName="Wakad"
                distance="12 mins"
                commuteTime="20 mins"
                slug="flats-near-wakad"
              />
            </Layout>
          } />
          <Route path="/location/flats-near-marunji" element={
            <Layout ariaLabel="Flats near Marunji Road Hinjewadi">
              <LocationLanding
                locationName="Marunji"
                distance="0 mins"
                commuteTime="Walking Distance"
                slug="flats-near-marunji"
              />
            </Layout>
          } />

          {/* Dynamic Sector/Locality Landing Pages */}
          <Route path="/location/:slug" element={
            <Layout ariaLabel="Sovereign Sector Landing Page">
              <HyperLocalLanding />
            </Layout>
          } />

          
          {/* Real Estate Market Reports / Long Form Content */}
          <Route path="/market-reports" element={
            <Layout ariaLabel="Pune Real Estate Market Reports">
              <Insights />
            </Layout>
          } />
          <Route path="/market-reports/:slug" element={
            <Layout ariaLabel="Real Estate Market Analysis">
              <Article />
            </Layout>
          } />

          {/* Locations Directory */}
          <Route path="/locations-directory" element={
            <Layout ariaLabel="Pune Real Estate Locations Directory">
              <LocationsDirectory />
            </Layout>
          } />
          <Route path="/kolte-patil-projects-pune" element={
            <Layout ariaLabel="Kolte Patil Projects in Pune | All 24 Townships & 24K">
              <KoltePatilPunePortfolio />
            </Layout>
          } />
          <Route path="/pune-real-estate-infrastructure" element={
            <Layout ariaLabel="Pune Real Estate Infrastructure | Metro, Ring Road & Growth">
              <PuneInfrastructureHub />
            </Layout>
          } />

          {/* Programmatic SEO (Scalable Permutations) */}
          <Route path="/search" element={
            <Layout ariaLabel="Kolte Patil Real Estate Search">
              <SiloLanding />
            </Layout>
          } />
          <Route path="/search/:siloSlug" element={
            <Layout ariaLabel="Kolte Patil Real Estate Search">
              <SiloLanding />
            </Layout>
          } />
          <Route path="/s/:siloSlug" element={
            <Layout ariaLabel="Kolte Patil Real Estate Search">
              <SiloLanding />
            </Layout>
          } />

          {/* Insights / Knowledge Hub */}
          <Route path="/insights" element={
            <Layout ariaLabel="Pune Real Estate Insights">
              <InsightsLanding />
            </Layout>
          } />
          <Route path="/insights/:slug" element={
            <Layout ariaLabel="Real Estate Market Analysis">
              <InsightDetail />
            </Layout>
          } />

          {/* Legal Compliance */}
          <Route path="/privacy-policy" element={
            <Layout ariaLabel="Privacy Policy">
              <PrivacyPolicy />
            </Layout>
          } />
          <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
          <Route path="/terms-of-service" element={
            <Layout ariaLabel="Terms of Service">
              <TermsOfService />
            </Layout>
          } />
          <Route path="/terms" element={<Navigate to="/terms-of-service" replace />} />
          <Route path="/disclaimer" element={
            <Layout ariaLabel="Legal Disclaimer">
              <Disclaimer />
            </Layout>
          } />
          <Route path="/editorial-policy" element={
            <Layout ariaLabel="Editorial Standards & MahaRERA Verification Methodology">
              <EditorialPolicy />
            </Layout>
          } />

          {/* FAQ Encyclopedia & Cluster FAQs */}
          <Route path="/faqs" element={
            <Layout ariaLabel="Kolte Patil Life Republic FAQ Encyclopedia">
              <FAQHub />
            </Layout>
          } />
          <Route path="/faqs/:slug" element={
            <Layout ariaLabel="Kolte Patil Life Republic Cluster FAQs">
              <ProjectFAQDetail />
            </Layout>
          } />

          {/* Research Artifacts & Technical Dossiers */}
          <Route path="/artifacts" element={
            <Layout ariaLabel="Kolte Patil Life Republic Research Artifacts">
              <ArtifactsHub />
            </Layout>
          } />
          <Route path="/artifacts/:slug" element={
            <Layout ariaLabel="Kolte Patil Life Republic Specification Dossier">
              <ArtifactDetail />
            </Layout>
          } />

          {/* HTML Sitemap */}
          <Route path="/sitemap" element={
            <Layout ariaLabel="Sovereign Site Directory">
              <HTMLSitemap />
            </Layout>
          } />

          {/* Phase 4 Routes */}
          <Route path="/nri-corner" element={
            <Layout ariaLabel="NRI Corner & Global Investment Desk">
              <NRICorner />
            </Layout>
          } />
          <Route path="/township-intelligence" element={
            <Layout ariaLabel="Hinjewadi Township Intelligence & Infrastructure Hub">
              <TownshipIntelligence />
            </Layout>
          } />
          <Route path="/nri-investment-guide" element={
            <Layout ariaLabel="Kolte Patil Life Republic NRI Investment Guide">
              <NRIInvestmentHub />
            </Layout>
          } />
          <Route path="/it-professionals-hinjewadi" element={
            <Layout ariaLabel="IT Professionals Hub | Life Republic Hinjewadi">
              <ITProfessionalsHub />
            </Layout>
          } />
          <Route path="/testimonials" element={
            <Layout ariaLabel="Resident Testimonials & Success Stories">
              <Testimonials />
            </Layout>
          } />
          <Route path="/reviews" element={<Navigate to="/testimonials" replace />} />
          <Route path="/life-republic-reviews" element={<Navigate to="/testimonials" replace />} />
          <Route path="/township-guide" element={
            <Layout ariaLabel="The Ultimate Guide to Kolte Patil Life Republic Hinjewadi">
              <TownshipGuide />
            </Layout>
          } />
          <Route path="/media-center" element={
            <Layout ariaLabel="Media Center & Press Monographs">
              <MediaCenter />
            </Layout>
          } />
          <Route path="/media-center/:slug" element={
            <Layout ariaLabel="Sovereign Media Monograph">
              <BlogPostPage />
            </Layout>
          } />
          <Route path="/lifestyle" element={
            <Layout ariaLabel="Life at Life Republic - 390 Acre Township">
              <Lifestyle />
            </Layout>
          } />
          <Route path="/sustainability" element={
            <Layout ariaLabel="Sustainability & Green Initiatives at Life Republic">
              <Sustainability />
            </Layout>
          } />
          <Route path="/community-hub" element={
            <Layout ariaLabel="Resident Hub & Community Forum at Life Republic">
              <CommunityForum />
            </Layout>
          } />
          <Route path="/community-forum" element={<Navigate to="/community-hub" replace />} />
          {/* Private Admin Leads Console (noindex, server-authenticated) */}
          <Route path="/crm-leads" element={<LeadsPortal />} />
          {/* Catch-all for 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      </GlobalErrorBoundary>
    </>
  );
}

export default App;
