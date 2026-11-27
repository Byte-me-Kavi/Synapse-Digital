"use client";

import Script from "next/script";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import { CONSENT_KEY } from "@/lib/consent";
import { GA_ID, GTM_ID, TRACKING_ENABLED } from "@/lib/tracking";

// Consent Mode v2 defaults: UK + EEA start denied, everywhere else granted.
// A choice saved by the cookie banner overrides the default before any tag runs.
const CONSENT_REGIONS = [
  "GB", "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT",
  "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "CH",
];

/** Runs first: dataLayer, gtag(), consent defaults, then the saved choice. */
const consentBootstrap = (mode: "gtm" | "gtag") => `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
window.__sdTagMode = '${mode}';
gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', region: ${JSON.stringify(CONSENT_REGIONS)} });
gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
try { var c = localStorage.getItem('${CONSENT_KEY}'); if (c === 'granted' || c === 'denied') gtag('consent', 'update', { analytics_storage: c }); } catch (e) {}
`;

/** Classify a clicked link into one of the conversion events we track. */
function linkEvent(a: HTMLAnchorElement): { name: string; params: Record<string, string> } | null {
  const href = a.getAttribute("href") ?? "";
  const label = (a.getAttribute("aria-label") || a.textContent || "").trim().slice(0, 80);
  const location = window.location.pathname;
  if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) return { name: "whatsapp_click", params: { label, location } };
  if (href.startsWith("mailto:")) return { name: "email_click", params: { label, location } };
  if (href.startsWith("tel:")) return { name: "phone_click", params: { label, location } };
  // Calls to action that lead to the inquiry page (e.g. "Start Project", "Get a Quote")
  if (href === "/contact" || href.startsWith("/contact#")) return { name: "cta_click", params: { label, location } };
  return null;
}

/**
 * Loads Google Tag Manager (preferred) or GA4 directly, with Consent Mode set
 * up first. Conversion clicks are tracked with one delegated listener.
 */
export default function Analytics() {
  useEffect(() => {
    if (!TRACKING_ENABLED) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const ev = linkEvent(a as HTMLAnchorElement);
      if (ev) trackEvent(ev.name, ev.params);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (GTM_ID) {
    // Single inline script so the order is guaranteed: consent first, then GTM.
    return (
      <Script id="gtm-init" strategy="afterInteractive">
        {`${consentBootstrap("gtm")}
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
    );
  }

  if (GA_ID) {
    return (
      <>
        <Script id="ga4-init" strategy="afterInteractive">
          {`${consentBootstrap("gtag")}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      </>
    );
  }

  return null;
}

/** GTM's no-JavaScript fallback (goes right after <body>). */
export function GtmNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
