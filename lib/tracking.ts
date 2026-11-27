/**
 * Tracking configuration. Measurement/container IDs are public by design
 * (they appear in every page's HTML), so defaults can live in code.
 *
 * - GA_ID: Google Analytics 4, loaded directly (default). Events are sent with
 *   gtag, so no Tag Manager setup is needed.
 * - GTM_ID: optional Google Tag Manager container. Set NEXT_PUBLIC_GTM_ID to
 *   use GTM instead (e.g. to add marketing pixels without code changes);
 *   GA4 must then be configured inside GTM.
 */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";
export const GA_ID = GTM_ID ? undefined : process.env.NEXT_PUBLIC_GA_ID || "G-4HRP32NX6M";
export const TRACKING_ENABLED = Boolean(GTM_ID || GA_ID);
