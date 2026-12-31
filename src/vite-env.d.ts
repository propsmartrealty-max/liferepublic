/// <reference types="vite/client" />
import 'react';

declare module 'swiper/css';
declare module 'swiper/css/navigation';
declare module 'swiper/css/pagination';
declare module 'swiper/css/scrollbar';
declare module 'swiper/css/effect-fade';

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

declare module 'react' {
  interface HTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
    toolparamdescription?: string;
  }
}

export {};
