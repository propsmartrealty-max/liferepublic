import { GlobalErrorBoundary } from './components/ui/GlobalErrorBoundary';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Suspense, lazy, useEffect, useState } from 'react';
import Home from './pages/Home';

// Route-Level Code Splitting (Reduces initial JS bundle by 80%+ for Google Core Web Vitals)
const Projects = lazy(() => import('./pages/Projects'));
const Amenities = lazy(() => import('./pages/Amenities').then((m: any) => ({ default: m.Amenities || m.default })));
const Contact = lazy(() => import('./pages/Contact').then((m: any) => ({ default: m.Contact || m.default })));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const About = lazy(() => import('./pages/About').then((m: any) => ({ default: m.About || m.default })));
const LocationHighlights = lazy(() => import('./pages/LocationHighlights').then((m: any) => ({ default: m.LocationHighlights || m.default })));
const Lifestyle = lazy(() => import('./pages/Lifestyle').then((m: any) => ({ default: m.Lifestyle || m.default })));
const TwoBHK = lazy(() => import('./pages/landing/TwoBHK').then((m: any) => ({ default: m.TwoBHK || m.default })));
const ThreeBHK = lazy(() => import('./pages/landing/ThreeBHK').then((m: any) => ({ default: m.ThreeBHK || m.default })));
const FourBHK = lazy(() => import('./pages/landing/FourBHK').then((m: any) => ({ default: m.FourBHK || m.default })));
const NRICorner = lazy(() => import('./pages/NRICorner').then((m: any) => ({ default: m.NRICorner || m.default })));
const Testimonials = lazy(() => import('./pages/Testimonials').then((m: any) => ({ default: m.Testimonials || m.default })));
const TownshipGuide = lazy(() => import('./pages/TownshipGuide').then((m: any) => ({ default: m.TownshipGuide || m.default })));
const MediaCenter = lazy(() => import('./pages/MediaCenter').then((m: any) => ({ default: m.MediaCenter || m.default })));
const BlogPostPage = lazy(() => import('./pages/BlogPost').then((m: any) => ({ default: m.BlogPostPage || m.default })));
const ConnectivityHub = lazy(() => import('./pages/ConnectivityHub').then((m: any) => ({ default: m.ConnectivityHub || m.default })));
const TownshipIntelligence = lazy(() => import('./pages/TownshipIntelligence').then((m: any) => ({ default: m.TownshipIntelligence || m.default })));
const HyperLocalLanding = lazy(() => import('./pages/HyperLocalLanding').then((m: any) => ({ default: m.HyperLocalLanding || m.default })));
const NRIInvestmentHub = lazy(() => import('./pages/NRIInvestmentHub').then((m: any) => ({ default: m.NRIInvestmentHub || m.default })));
const ITProfessionalsHub = lazy(() => import('./pages/ITProfessionalsHub').then((m: any) => ({ default: m.ITProfessionalsHub || m.default })));
const Sustainability = lazy(() => import('./pages/Sustainability').then((m: any) => ({ default: m.Sustainability || m.default })));
const CommunityForum = lazy(() => import('./pages/CommunityForum').then((m: any) => ({ default: m.CommunityForum || m.default })));
const LocationLanding: React.ComponentType<any> = lazy(() => import('./pages/LocationLanding').then((m: any) => ({ default: m.LocationLanding || m.default })));
const Insights = lazy(() => import('./pages/Insights'));
const Article = lazy(() => import('./pages/Article'));
const LocationsDirectory = lazy(() => import('./pages/LocationsDirectory'));
const NotFound = lazy(() => import('./pages/NotFound').then((m: any) => ({ default: m.NotFound || m.default })));
const HTMLSitemap = lazy(() => import('./pages/HTMLSitemap'));
const InsightsLanding = lazy(() => import('./pages/InsightsLanding').then((m: any) => ({ default: m.InsightsLanding || m.default })));
const InsightDetail = lazy(() => import('./pages/InsightDetail').then((m: any) => ({ default: m.InsightDetail || m.default })));
const SiloLanding = lazy(() => import('./pages/SiloLanding').then((m: any) => ({ default: m.SiloLanding || m.default })));
const FAQHub = lazy(() => import('./pages/FAQHub').then((m: any) => ({ default: m.FAQHub || m.default })));
const ProjectFAQDetail = lazy(() => import('./pages/ProjectFAQDetail').then((m: any) => ({ default: m.ProjectFAQDetail || m.default })));
const ArtifactsHub = lazy(() => import('./pages/ArtifactsHub').then((m: any) => ({ default: m.ArtifactsHub || m.default })));
const ArtifactDetail = lazy(() => import('./pages/ArtifactDetail').then((m: any) => ({ default: m.ArtifactDetail || m.default })));
const PrivacyPolicy = lazy(() => import('./pages/legal/PrivacyPolicy').then((m: any) => ({ default: m.PrivacyPolicy || m.default })));
const TermsOfService = lazy(() => import('./pages/legal/TermsOfService').then((m: any) => ({ default: m.TermsOfService || m.default })));
const Disclaimer = lazy(() => import('./pages/legal/Disclaimer').then((m: any) => ({ default: m.Disclaimer || m.default })));
const EditorialPolicy = lazy(() => import('./pages/EditorialPolicy').then((m: any) => ({ default: m.EditorialPolicy || m.default })));
const SalesOffice = lazy(() => import('./pages/SalesOffice').then((m: any) => ({ default: m.SalesOffice || m.default })));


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
    if (window.matchMedia('(pointer: fine)').matches) {
      setIsFinePointer(true);
    }
    const activateOverlays = () => {
      setMountOverlays(true);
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
          {/* Catch-all for 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      </GlobalErrorBoundary>
    </>
  );
}

export default App;
