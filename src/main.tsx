import { StrictMode, startTransition } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App, { preloadRouteForPath } from './App.tsx';
import { GlobalErrorBoundary } from './components/ui/GlobalErrorBoundary';

const rootElement = document.getElementById('root')!;

const app = (
    <StrictMode>
        <GlobalErrorBoundary>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </GlobalErrorBoundary>
    </StrictMode>
);

const ssrCanonical = document.querySelector('meta[name="ssr-canonical"]')?.getAttribute('content') || '';
const isCurrentRoutePreRendered =
    Boolean(ssrCanonical) &&
    ssrCanonical !== 'fallback' &&
    !(ssrCanonical === 'https://life-republic.in/' && window.location.pathname !== '/');

const hasPreRenderedHtml =
    isCurrentRoutePreRendered &&
    rootElement.children.length > 0 &&
    !rootElement.innerHTML.includes('<!--app-html-->');

async function bootstrap() {
    if (hasPreRenderedHtml) {
        try {
            await preloadRouteForPath(window.location.pathname);
        } catch {
            // Fall through cleanly if chunk preload fails
        }
        const runHydration = () => {
            startTransition(() => {
                hydrateRoot(rootElement, app, {
                    onRecoverableError(error) {
                        if (import.meta.env.DEV) {
                            console.warn('Hydration recoverable notice:', error);
                        }
                    },
                });
            });
        };
        if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
            window.requestAnimationFrame(() => window.setTimeout(runHydration, 0));
        } else {
            runHydration();
        }
    } else {
        createRoot(rootElement).render(app);
    }
}

void bootstrap();
