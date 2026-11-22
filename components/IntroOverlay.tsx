"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Logo from "./Logo";
import Slogan from "./Slogan";
import { INTRO_STORAGE_KEY as KEY } from "@/lib/inlineScripts";



declare global {
  interface Window {
    __sdIntroSkip?: boolean;
  }
}

/** Seconds above-the-fold animations should wait so they play after the intro. */
export function getIntroDelay() {
  if (typeof window === "undefined") return 0;
  return window.__sdIntroSkip ? 0 : 1.85;
}

/**
 * Brief brand intro. Animation is pure CSS so it starts before hydration and
 * the page underneath is fully rendered (good for SEO and LCP).
 */
export default function IntroOverlay() {
  const [mounted, setMounted] = useState(true);

  // React resets <html> attributes on hydration — restore the skip flag before paint
  useLayoutEffect(() => {
    if (window.__sdIntroSkip) document.documentElement.setAttribute("data-intro", "skip");
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    const t = setTimeout(() => {
      setMounted(false);
      // Later client-side navigations shouldn't wait for the intro
      window.__sdIntroSkip = true;
      document.documentElement.setAttribute("data-intro", "skip");
    }, 2700);
    return () => clearTimeout(t);
  }, []);

  if (!mounted) return null;

  return (
    <div aria-hidden className="intro-overlay fixed inset-0 z-[100] flex items-center justify-center bg-bg">
      <div className="flex flex-col items-center">
        <div className="intro-mark">
          <Logo variant="emblem" priority className="h-14 md:h-[4.5rem]" sizes="200px" alt="" />
        </div>
        <div className="mt-6 overflow-hidden pb-1 md:mt-7">
          <div className="intro-text">
            <Logo variant="text" priority className="h-6 md:h-8" sizes="260px" alt="" />
          </div>
        </div>
        <div className="intro-line mt-7 h-px w-28 origin-center bg-brand-gradient" />
        <p className="intro-slogan mt-5 font-mono text-xs tracking-[0.12em] text-muted md:text-sm">
          <Slogan />
        </p>
      </div>
      <style>{`
        html[data-intro="skip"] .intro-overlay { display: none; }
        .intro-overlay { animation: intro-out 0.8s cubic-bezier(0.76,0,0.24,1) 1.75s forwards; }
        .intro-mark { animation: intro-mark 0.9s cubic-bezier(0.16,1,0.3,1) both; }
        .intro-text { animation: intro-text 1s cubic-bezier(0.16,1,0.3,1) 0.4s both; }
        .intro-line { animation: intro-line 0.9s cubic-bezier(0.16,1,0.3,1) 0.8s both; }
        .intro-slogan { animation: intro-fade 0.7s ease 1.05s both; }
        @keyframes intro-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @keyframes intro-mark {
          from { opacity: 0; transform: scale(0.92); filter: blur(8px); clip-path: inset(0 50% 0 50%); }
          to { opacity: 1; transform: scale(1); filter: blur(0); clip-path: inset(0 0 0 0); }
        }
        @keyframes intro-text {
          from { opacity: 0; transform: translateY(105%); filter: blur(6px); clip-path: inset(0 100% 0 0); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); clip-path: inset(0 0 0 0); }
        }
        @keyframes intro-line { from { transform: scaleX(0); opacity: 0; } to { transform: scaleX(1); opacity: 1; } }
        @keyframes intro-out {
          to { clip-path: inset(0 0 100% 0); visibility: hidden; pointer-events: none; }
        }
      `}</style>
    </div>
  );
}
