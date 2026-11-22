/**
 * Tiny scripts inlined into <head> so they run before first paint.
 *
 * They live in a plain (non-"use client") module on purpose: the root layout is a
 * Server Component, and importing a value from a client module there yields a
 * client reference instead of the actual string.
 */

export const THEME_STORAGE_KEY = "sd-theme";
export const INTRO_STORAGE_KEY = "sd-intro-seen";

/** Apply the stored (or OS) theme before paint; remember the decision on window. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}window.__sdTheme=t;document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}})();`;

/** Skip the brand intro if it already played this session (or motion is reduced). */
export const introSkipScript = `(function(){try{if(sessionStorage.getItem("${INTRO_STORAGE_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){window.__sdIntroSkip=true;document.documentElement.setAttribute("data-intro","skip")}}catch(e){}})();`;
