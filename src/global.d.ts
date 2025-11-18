/// <reference types="astro/client" />

declare global {
  interface Window {
    particlesInit: (engine: any) => Promise<void>;
    particlesLoaded: (container: any) => void;
  }
}

export {};
