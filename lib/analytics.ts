/**
 * Send a conversion event. With Google Tag Manager it is pushed to the
 * dataLayer as { event, ...params } (use a GTM "Custom Event" trigger);
 * with a direct GA4 install it goes through gtag. No-op if neither is loaded.
 */
type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __sdTagMode?: "gtm" | "gtag";
  }
}

export function trackEvent(name: string, params?: EventParams) {
  if (typeof window === "undefined") return;
  if (window.__sdTagMode === "gtm" && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: name, ...params });
  } else if (window.__sdTagMode === "gtag" && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}
