"use client";

import Script from "next/script";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

// UK + EEA: analytics cookies stay off until consent is granted (Consent Mode v2).
// GA still receives cookieless pings there; everywhere else it is granted.
const CONSENT_REGIONS = [
  "GB", "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT",
  "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "CH",
];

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
 * Google Analytics 4. Renders nothing unless NEXT_PUBLIC_GA_ID is set.
 * Page views are automatic (including client-side navigation via GA's
 * enhanced measurement). Conversion clicks are tracked with one delegated listener.
 */
export default function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const ev = linkEvent(a as HTMLAnchorElement);
      if (ev) trackEvent(ev.name, ev.params);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', region: ${JSON.stringify(CONSENT_REGIONS)} });
gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  );
}
