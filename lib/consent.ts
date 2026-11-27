/**
 * Cookie consent state for Google Analytics (Consent Mode v2).
 * The choice lives in localStorage; changes are pushed to gtag immediately.
 */
export type ConsentChoice = "granted" | "denied";

export const CONSENT_KEY = "sd-cookie-consent";
const CHANGE_EVENT = "sd-consent-change";
export const OPEN_EVENT = "sd-consent-open";

export function readConsent(): ConsentChoice | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {}
  // Analytics only — this site runs no advertising, so ad signals stay denied
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("consent", "update", { analytics_storage: choice });
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Subscribe to consent changes (this tab and other tabs). */
export function subscribeConsent(cb: () => void) {
  window.addEventListener(CHANGE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CHANGE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Ask the banner to reopen (e.g. from a "Cookie settings" link). */
export function openConsentBanner() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
