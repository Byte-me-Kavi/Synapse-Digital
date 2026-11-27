/**
 * Thin wrapper over GA4's gtag. Safe to call anywhere: it does nothing when
 * Google Analytics isn't configured (NEXT_PUBLIC_GA_ID unset) or not loaded yet.
 */
type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: GtagParams) => void;
  }
}

export function trackEvent(name: string, params?: GtagParams) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
