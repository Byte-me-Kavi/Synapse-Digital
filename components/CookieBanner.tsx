"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Cookie } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { OPEN_EVENT, readConsent, saveConsent, subscribeConsent, type ConsentChoice } from "@/lib/consent";
import { cn } from "@/lib/utils";
import { TRACKING_ENABLED } from "@/lib/tracking";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Cookie consent banner for Google Analytics. Shown until the visitor chooses,
 * and reopened from "Cookie settings" in the footer. Renders nothing when
 * analytics isn't configured, because the site then sets no tracking cookies.
 */
export default function CookieBanner() {
  // "server" during SSR/hydration so the banner never flashes for returning visitors
  const choice = useSyncExternalStore<ConsentChoice | null | "server">(subscribeConsent, readConsent, () => "server");
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  if (!TRACKING_ENABLED) return null;
  const visible = choice !== "server" && (choice === null || reopened);

  const decide = (c: ConsentChoice) => {
    saveConsent(c);
    setReopened(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 24 }}
          // First appearance waits a moment; closing is immediate
          animate={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, delay: choice === null && !reopened ? 1.2 : 0, ease: EASE },
          }}
          exit={{ opacity: 0, y: 24, transition: { duration: 0.3, ease: EASE } }}
          className={cn(
            "fixed bottom-4 left-4 right-20 z-[44] rounded-2xl border border-line bg-surface/95 p-5 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.35)] backdrop-blur-xl",
            "md:bottom-8 md:left-8 md:right-auto md:max-w-sm"
          )}
        >
          <div className="mb-3 flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-accent-text">
              <Cookie className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <p className="font-medium text-fg">Cookies</p>
          </div>
          <p className="text-sm leading-relaxed text-muted">
            We use analytics cookies to understand how visitors use our site so we can improve it. No advertising
            cookies.{" "}
            <Link href="/privacy" className="text-accent-text underline-offset-2 hover:underline">
              Privacy Policy
            </Link>
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => decide("granted")}
              className="flex-1 rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => decide("denied")}
              className="flex-1 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-fg transition-colors hover:bg-fg/[0.04]"
            >
              Decline
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Footer link that reopens the banner. Hidden when analytics isn't configured. */
export function CookieSettingsLink({ className }: { className?: string }) {
  if (!TRACKING_ENABLED) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className={cn("link-underline text-left text-[0.95rem] text-muted hover:text-fg", className)}
    >
      Cookie settings
    </button>
  );
}
