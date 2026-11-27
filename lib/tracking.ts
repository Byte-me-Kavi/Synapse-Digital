/**
 * Tracking configuration. Container/measurement IDs are public by design
 * (they appear in every page's HTML), so a default can live in code.
 *
 * - GTM_ID: Google Tag Manager container. When set, GTM loads and GA4 is
 *   configured inside GTM (not here).
 * - GA_ID: direct GA4 install, used only when no GTM container is set.
 */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-NHM5VN2R";
export const GA_ID = GTM_ID ? undefined : process.env.NEXT_PUBLIC_GA_ID;
export const TRACKING_ENABLED = Boolean(GTM_ID || GA_ID);
