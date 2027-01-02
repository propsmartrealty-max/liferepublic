import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrainCircuit } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingContact } from '../ui/FloatingContact';
import { Breadcrumbs } from '../seo/Breadcrumbs';
import { NRIBar } from '../ui/NRIBar';

const EnquiryModal = lazy(() => import('../ui/EnquiryModal').then(m => ({ default: m.EnquiryModal })));
const NeuralSearch = lazy(() => import('../ui/NeuralSearch').then(m => ({ default: m.NeuralSearch })));
const TownshipAgent = lazy(() => import('../sections/TownshipAgent').then(m => ({ default: m.TownshipAgent })));
const ExitIntentModal = lazy(() => import('../ui/ExitIntentModal').then(m => ({ default: m.ExitIntentModal })));

interface LayoutProps {
  children: React.ReactNode;
  ariaLabel?: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, ariaLabel }) => {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [enquiryProject, setEnquiryProject] = useState<string | undefined>(undefined);
  const [enquiryType, setEnquiryType] = useState<string | undefined>(undefined);
  const [agentMounted, setAgentMounted] = useState(false);
  const [agentDefaultOpen, setAgentDefaultOpen] = useState(false);
  const [exitIntentMounted, setExitIntentMounted] = useState(false);

  useEffect(() => {
    const handleEnquiryOpen = (e: CustomEvent<{ project?: string; projectName?: string; cluster?: string; type?: string; source?: string }>) => {
        const proj = e.detail?.project || e.detail?.projectName || e.detail?.cluster;
        const typ = e.detail?.type || e.detail?.source || 'Priority Site Visit';
        setEnquiryProject(proj);
        setEnquiryType(typ);
        setIsEnquiryOpen(true);
    };
    const handleSearchOpen = () => setIsSearchOpen(true);
    const handleAgentOpen = () => {
        setAgentDefaultOpen(true);
        setAgentMounted(true);
    };

    window.addEventListener('open-enquiry-modal', handleEnquiryOpen as EventListener);
    window.addEventListener('open-neural-search', handleSearchOpen);
    window.addEventListener('open-command-palette', handleSearchOpen);
    window.addEventListener('open-sovereign-ai', handleAgentOpen);

    let exitTimer: number | undefined;
    const onPointerMove = () => {
        if (!window.matchMedia('(pointer: coarse)').matches) {
            setExitIntentMounted(true);
        }
    };
    if (!window.matchMedia('(pointer: coarse)').matches) {
        window.addEventListener('mousemove', onPointerMove, { once: true, passive: true });
        exitTimer = window.setTimeout(() => setExitIntentMounted(true), 10000);
    }

    const handleKeyDown = (e: KeyboardEvent) => {
        if ((e.metaKey || e.ctrlKey)) {
            if (e.key === 'k') {
                e.preventDefault();
                setIsSearchOpen(prev => !prev);
            }
        }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (exitTimer) window.clearTimeout(exitTimer);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('open-enquiry-modal', handleEnquiryOpen as EventListener);
      window.removeEventListener('open-neural-search', handleSearchOpen);
      window.removeEventListener('open-command-palette', handleSearchOpen);
      window.removeEventListener('open-sovereign-ai', handleAgentOpen);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="min-h-[75vh] bg-transparent flex flex-col font-sans selection:bg-accent selection:text-[#202124] overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#202124] focus:text-white focus:font-bold focus:text-xs focus:shadow-xl"
      >
        Skip to main content
      </a>
      <NRIBar />
      <Navbar />
      <Breadcrumbs />
      <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none" aria-label={ariaLabel}>
        <div>{children}</div>
      </main>
      <Footer />
      <FloatingContact />
      {!agentMounted && (
        <button
          type="button"
          onMouseEnter={() => {
            void import('../sections/TownshipAgent');
          }}
          onClick={() => {
            setAgentDefaultOpen(true);
            setAgentMounted(true);
          }}
          className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 px-4 py-3 bg-[#151822]/95 text-white rounded-full shadow-2xl border border-white/20 sm:backdrop-blur-md group hover:bg-[#1f2433] transition-all"
          aria-label="AI Concierge All Models Ready — Open Township Assistant"
        >
          <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-accent/20 text-[#E5C07B]">
            <BrainCircuit size={18} />
            <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-xs font-bold leading-tight">{'AI Concierge '}</div>
            <div className="text-[10px] text-gray-300 font-medium">All Models Ready</div>
          </div>
        </button>
      )}
      <Suspense fallback={null}>
        {agentMounted && <TownshipAgent defaultOpen={agentDefaultOpen} />}
        {isEnquiryOpen && (
          <EnquiryModal 
            isOpen={isEnquiryOpen}
            onClose={() => {
                setIsEnquiryOpen(false);
                setEnquiryProject(undefined);
                setEnquiryType(undefined);
            }}
            projectName={enquiryProject}
            enquiryType={enquiryType}
          />
        )}
        {isSearchOpen && (
          <NeuralSearch 
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
          />
        )}
        {exitIntentMounted && <ExitIntentModal />}
      </Suspense>
    </div>
  );
};
