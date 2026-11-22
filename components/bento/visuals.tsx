"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Heart, MapPin, MessageCircle, Rocket, Search, ShoppingBag, Sparkles, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { SiFacebook, SiGoogleads, SiTiktok, SiYoutube } from "react-icons/si";
import { cn } from "@/lib/utils";

/*
 * Small looping illustrations for bento cards. Each one is mounted only while
 * visible (see VisualFrame), so the loops cost nothing off-screen.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

function useTicker(ms: number) {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((x) => x + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return t;
}

const Line = ({ w, className }: { w: string | number; className?: string }) => (
  <div className={cn("h-1.5 rounded-full bg-fg/10", className)} style={{ width: w }} />
);

const Win = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("rounded-xl border border-line bg-surface shadow-[0_16px_40px_-20px_rgb(0_0_0/0.35)]", className)}>
    {children}
  </div>
);

const Chrome = () => (
  <div className="flex gap-1 border-b border-line px-3 py-2">
    {[0, 1, 2].map((i) => (
      <span key={i} className="h-1.5 w-1.5 rounded-full bg-fg/15" />
    ))}
  </div>
);

const Stage = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("absolute inset-0 flex items-center justify-center p-5", className)}>{children}</div>
);

/* ═════════════════════════ Web solutions ═════════════════════════ */

/** Landing page: email gets typed, the CTA converts, a lead lands. */
export function LandingVisual() {
  const t = useTicker(2800);
  return (
    <Stage>
      <Win className="relative w-[82%] max-w-sm">
        <Chrome />
        <div className="space-y-3 p-4">
          <Line w="70%" className="h-2.5 bg-fg/20" />
          <Line w="50%" />
          <div className="flex items-center gap-2 pt-1">
            <div className="flex h-8 flex-1 items-center overflow-hidden rounded-lg border border-line bg-bg-soft px-2.5 font-mono text-[11px] text-fg">
              <motion.span
                key={t}
                className="inline-block overflow-hidden whitespace-nowrap"
                initial={{ width: "0ch" }}
                animate={{ width: "15ch" }}
                transition={{ duration: 1, ease: "linear" }}
              >
                you@company.com
              </motion.span>
              <motion.span
                className="ml-px h-3.5 w-px bg-fg"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            </div>
            <motion.div
              key={`b${t}`}
              className="flex h-8 items-center rounded-lg bg-accent px-3 text-[11px] font-medium text-on-accent"
              animate={{ scale: [1, 1, 0.92, 1] }}
              transition={{ duration: 1.6, times: [0, 0.7, 0.8, 1] }}
            >
              Get started
            </motion.div>
          </div>
        </div>
        <AnimatePresence>
          <motion.div
            key={`toast${t}`}
            className="absolute -right-3 -top-4 flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] text-fg shadow-lg"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.5, delay: 1.5, ease: EASE }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            New lead +1
          </motion.div>
        </AnimatePresence>
      </Win>
    </Stage>
  );
}

/** E-commerce: a product flies into the cart; the badge counts up. */
export function EcommerceVisual() {
  const t = useTicker(1800);
  const pick = t % 3;
  const grads = [
    "from-pink/70 to-blush/60",
    "from-blush/60 to-pink/40",
    "from-pink/40 to-fg/20",
  ];
  return (
    <Stage>
      <Win className="relative w-[86%] max-w-md">
        <div className="flex items-center justify-between border-b border-line px-3 py-2">
          <Line w={48} className="h-2 bg-fg/20" />
          <div className="relative">
            <ShoppingBag className="h-4 w-4 text-fg" />
            <AnimatePresence mode="popLayout">
              <motion.span
                key={t}
                className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[9px] font-semibold text-on-accent"
                initial={{ scale: 0.4 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 18, delay: 0.75 }}
              >
                {(t % 9) + 1}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5 p-3">
          {grads.map((g, i) => (
            <div
              key={i}
              className={cn(
                "rounded-lg border p-1.5 transition-colors duration-500",
                i === pick ? "border-accent/60" : "border-line"
              )}
            >
              <div className={cn("aspect-square rounded-md bg-gradient-to-br", g)} />
              <Line w="80%" className="mt-2" />
              <Line w="40%" className="mt-1.5 bg-fg/20" />
            </div>
          ))}
        </div>
        <motion.span
          key={`fly${t}`}
          className="absolute h-3 w-3 rounded-full bg-brand-gradient shadow-[0_0_12px_rgba(255,125,180,0.8)]"
          initial={{ left: `${18 + pick * 31}%`, top: "50%", opacity: 0, scale: 1 }}
          animate={{ left: "92%", top: "6%", opacity: [0, 1, 1, 0], scale: [1, 1, 0.5, 0.3] }}
          transition={{ duration: 0.8, ease: EASE }}
        />
      </Win>
    </Stage>
  );
}

/** Business website: tabs switch and pages swap. */
export function BusinessVisual() {
  const t = useTicker(2000);
  const tab = t % 4;
  const tabs = ["Home", "About", "Services", "Contact"];
  return (
    <Stage>
      <Win className="w-[82%] max-w-sm overflow-hidden">
        <div className="flex items-center gap-3 border-b border-line px-3 py-2">
          <span className="h-3 w-3 rounded-sm bg-brand-gradient" />
          <div className="flex gap-2.5">
            {tabs.map((label, i) => (
              <span key={label} className={cn("relative text-[10px] transition-colors", i === tab ? "text-fg" : "text-subtle")}>
                {label}
                {i === tab && (
                  <motion.span layoutId="biz-tab" className="absolute -bottom-2 left-0 right-0 h-px bg-accent" />
                )}
              </span>
            ))}
          </div>
        </div>
        <div className="relative h-28 p-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="h-full"
            >
              {tab === 0 && (
                <div className="flex h-full gap-3">
                  <div className="flex-1 space-y-2">
                    <Line w="90%" className="h-2.5 bg-fg/20" />
                    <Line w="70%" />
                    <Line w="60%" />
                    <div className="mt-3 h-5 w-16 rounded-md bg-accent" />
                  </div>
                  <div className="w-2/5 rounded-lg bg-gradient-to-br from-pink/50 to-blush/40" />
                </div>
              )}
              {tab === 1 && (
                <div className="flex h-full items-center gap-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="flex-1 space-y-2 text-center">
                      <div className="mx-auto h-8 w-8 rounded-full bg-fg/10" />
                      <Line w="80%" className="mx-auto" />
                    </div>
                  ))}
                </div>
              )}
              {tab === 2 && (
                <div className="grid h-full grid-cols-2 gap-2">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="rounded-md border border-line p-2">
                      <Line w="60%" className="bg-fg/20" />
                      <Line w="85%" className="mt-1.5" />
                    </div>
                  ))}
                </div>
              )}
              {tab === 3 && (
                <div className="flex h-full gap-3">
                  <div className="flex-1 space-y-2">
                    <div className="h-5 rounded-md border border-line" />
                    <div className="h-5 rounded-md border border-line" />
                    <div className="h-5 w-14 rounded-md bg-accent" />
                  </div>
                  <div className="relative w-2/5 overflow-hidden rounded-lg bg-fg/[0.06]">
                    <div className="bg-grid absolute inset-0" />
                    <motion.div
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-blush"
                      animate={{ y: [-6, 0, -6] }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                    >
                      <MapPin className="h-5 w-5" />
                    </motion.div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </Win>
    </Stage>
  );
}

/** Portfolio: a filterable gallery that re-sorts itself. */
export function PortfolioVisual() {
  const t = useTicker(2200);
  const orders = [
    [0, 1, 2, 3, 4, 5],
    [3, 0, 5, 1, 4, 2],
    [5, 2, 0, 4, 3, 1],
  ];
  const order = orders[t % orders.length];
  const tiles = [
    "from-pink/70 to-blush/50 row-span-2",
    "from-fg/20 to-fg/5",
    "from-blush/60 to-pink/30",
    "from-pink/40 to-fg/10 row-span-2",
    "from-fg/15 to-pink/30",
    "from-blush/40 to-fg/10",
  ];
  const chips = ["All", "Web", "Brand"];
  return (
    <Stage className="flex-col gap-3">
      <div className="flex gap-1.5">
        {chips.map((c, i) => (
          <span
            key={c}
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-[10px] transition-colors duration-300",
              i === t % 3 ? "border-transparent bg-fg text-bg" : "border-line text-muted"
            )}
          >
            {c}
          </span>
        ))}
      </div>
      <div className="grid h-[62%] w-[78%] max-w-sm grid-cols-3 grid-rows-3 gap-2">
        {order.map((k) => (
          <motion.div
            key={k}
            layout
            transition={{ duration: 0.7, ease: EASE }}
            className={cn("rounded-lg bg-gradient-to-br", tiles[k])}
          />
        ))}
      </div>
    </Stage>
  );
}

/** SEO: your site climbs the results to #1. */
export function SeoVisual() {
  const t = useTicker(1700);
  const stages = [
    ["a", "b", "you", "c"],
    ["a", "you", "b", "c"],
    ["you", "a", "b", "c"],
    ["you", "a", "b", "c"],
  ];
  const rows = stages[t % stages.length];
  return (
    <Stage>
      <Win className="w-[84%] max-w-sm p-3">
        <div className="mb-3 flex h-8 items-center gap-2 rounded-full border border-line bg-bg-soft px-3 text-[11px] text-muted">
          <Search className="h-3.5 w-3.5" />
          web design sri lanka
        </div>
        <div className="space-y-1.5">
          {rows.map((r, i) => (
            <motion.div
              key={r}
              layout
              transition={{ duration: 0.6, ease: EASE }}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2 py-1.5",
                r === "you" ? "bg-accent-soft ring-1 ring-accent/30" : ""
              )}
            >
              <span className={cn("w-4 font-mono text-[10px]", r === "you" ? "text-accent-text" : "text-subtle")}>{i + 1}</span>
              <div className="flex-1 space-y-1">
                {r === "you" ? (
                  <span className="text-[11px] font-medium text-fg">yoursite.com</span>
                ) : (
                  <Line w={`${55 + (r.charCodeAt(0) % 3) * 12}%`} className="bg-fg/15" />
                )}
                <Line w="80%" className="h-1" />
              </div>
              {r === "you" && i === 0 && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-emerald-500">
                  <TrendingUp className="h-3.5 w-3.5" />
                </motion.span>
              )}
            </motion.div>
          ))}
        </div>
      </Win>
    </Stage>
  );
}

/** Website updates: a change log ticks through the card's own features. */
export function UpdatesVisual({ items }: { items: string[] }) {
  const t = useTicker(900);
  const n = items.length;
  const shown = Math.min(t % (n + 3), n);
  return (
    <Stage>
      <Win className="w-[84%] max-w-sm p-3">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="font-mono text-[10px] text-subtle">changelog</span>
          <span className="font-mono text-[10px] text-accent-text">
            {shown}/{n}
          </span>
        </div>
        <div className="mb-3 h-1 overflow-hidden rounded-full bg-fg/10">
          <motion.div className="h-full bg-brand-gradient" animate={{ width: `${(shown / n) * 100}%` }} transition={{ duration: 0.5, ease: EASE }} />
        </div>
        <ul className="space-y-1.5">
          {items.slice(0, 4).map((label, i) => (
            <li key={label} className="flex items-center gap-2 text-[11px]">
              <span
                className={cn(
                  "flex h-4 w-4 items-center justify-center rounded-full border transition-colors duration-300",
                  i < shown ? "border-transparent bg-emerald-500 text-white" : "border-line text-transparent"
                )}
              >
                <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
              <span className={cn("transition-colors duration-300", i < shown ? "text-fg" : "text-subtle")}>{label}</span>
            </li>
          ))}
        </ul>
      </Win>
    </Stage>
  );
}

/** Redesign: a divider sweeps between the old and the new layout. */
export function RedesignVisual() {
  return (
    <div className="absolute inset-0 p-5">
      <div className="relative h-full overflow-hidden rounded-xl border border-line">
        {/* New */}
        <div className="absolute inset-0 bg-surface p-4">
          <div className="flex h-full gap-4">
            <div className="flex flex-1 flex-col justify-center gap-2.5">
              <div className="h-1.5 w-12 rounded-full bg-brand-gradient" />
              <div className="h-3 w-[85%] rounded-full bg-fg/80" />
              <div className="h-3 w-[60%] rounded-full bg-fg/80" />
              <Line w="70%" />
              <div className="mt-1 h-6 w-20 rounded-full bg-accent" />
            </div>
            <div className="w-[42%] rounded-xl bg-gradient-to-br from-pink/60 to-blush/50" />
          </div>
        </div>
        {/* Old (clipped) */}
        <motion.div
          className="absolute inset-0 bg-[#ece7dc] p-4"
          animate={{ clipPath: ["inset(0 70% 0 0)", "inset(0 25% 0 0)", "inset(0 70% 0 0)"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="mb-2 h-4 w-full bg-[#4a6b8a]" />
          <div className="mb-2 h-3 w-1/2 bg-[#c9c1af]" />
          <div className="grid grid-cols-3 gap-1.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-6 bg-[#d8d0bf]" />
            ))}
          </div>
          <div className="mt-2 h-5 w-16 bg-[#b5483f]" />
        </motion.div>
        {/* Divider */}
        <motion.div
          className="absolute inset-y-0 w-px bg-fg/70"
          animate={{ left: ["30%", "75%", "30%"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line bg-surface shadow" />
        </motion.div>
      </div>
    </div>
  );
}

/* ═════════════════════════ Social: content ═════════════════════════ */

/** Social posts: a post collects likes; the week's schedule fills in. */
export function PostsVisual() {
  const t = useTicker(1600);
  return (
    <Stage className="gap-4">
      <Win className="w-44 overflow-hidden">
        <div className="flex items-center gap-2 p-2.5">
          <span className="h-5 w-5 rounded-full bg-brand-gradient" />
          <Line w={56} className="bg-fg/20" />
        </div>
        <div className="aspect-square bg-gradient-to-br from-pink/60 via-blush/40 to-pink/20" />
        <div className="flex items-center gap-3 p-2.5 text-fg">
          <motion.span key={t} initial={{ scale: 0.6 }} animate={{ scale: [1.35, 1] }} transition={{ duration: 0.45 }}>
            <Heart className="h-4 w-4 fill-blush text-blush" />
          </motion.span>
          <MessageCircle className="h-4 w-4 text-muted" />
          <span className="ml-auto font-mono text-[10px] text-muted">{(1240 + t * 37).toLocaleString()}</span>
        </div>
      </Win>
      <div className="hidden flex-col gap-1.5 sm:flex">
        {["Mon", "Wed", "Fri"].map((d, i) => (
          <div key={d} className="flex items-center gap-2 rounded-full border border-line bg-surface px-2.5 py-1 text-[10px]">
            <span
              className={cn(
                "flex h-3.5 w-3.5 items-center justify-center rounded-full transition-colors",
                i <= t % 4 ? "bg-emerald-500 text-white" : "bg-fg/10 text-transparent"
              )}
            >
              <Check className="h-2 w-2" strokeWidth={3} />
            </span>
            <span className="text-muted">{d}</span>
          </div>
        ))}
      </div>
    </Stage>
  );
}

/** Reels & short videos: a vertical player with story progress. */
export function ReelsVisual() {
  const t = useTicker(2400);
  const clip = t % 3;
  const grads = ["from-pink/80 to-blush/60", "from-blush/70 to-pink/30", "from-fg/40 to-pink/60"];
  return (
    <Stage>
      <div className="relative h-[88%] max-h-[17rem] aspect-[9/16] overflow-hidden rounded-[18px] border border-line bg-fg/10 shadow-xl">
        <AnimatePresence initial={false}>
          <motion.div
            key={clip}
            className={cn("absolute inset-0 bg-gradient-to-b", grads[clip])}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-30%", opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          />
        </AnimatePresence>
        <div className="absolute inset-x-2 top-2 flex gap-1">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/30">
              {i < clip && <div className="h-full w-full bg-white" />}
              {i === clip && (
                <motion.div key={t} className="h-full bg-white" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2.4, ease: "linear" }} />
              )}
            </div>
          ))}
        </div>
        <div className="absolute bottom-3 right-2 flex flex-col items-center gap-2 text-white">
          <Heart className="h-3.5 w-3.5" />
          <MessageCircle className="h-3.5 w-3.5" />
        </div>
        <div className="absolute bottom-3 left-2.5 space-y-1">
          <div className="h-1.5 w-12 rounded-full bg-white/80" />
          <div className="h-1.5 w-8 rounded-full bg-white/50" />
        </div>
      </div>
    </Stage>
  );
}

/** AI-generated video: an avatar presenter, live waveform and a render pass. */
export function AiVideoVisual() {
  const bars = 18;
  return (
    <Stage>
      <Win className="relative aspect-video w-[84%] max-w-sm overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink/30 via-transparent to-blush/25" />
        <div className="absolute left-1/2 top-[18%] flex -translate-x-1/2 flex-col items-center">
          <div className="h-10 w-10 rounded-full bg-fg/25" />
          <div className="mt-1 h-10 w-20 rounded-t-full bg-fg/20" />
        </div>
        <div className="absolute bottom-3 left-1/2 flex h-6 -translate-x-1/2 items-end gap-[3px]">
          {Array.from({ length: bars }).map((_, i) => (
            <motion.span
              key={i}
              className="w-[3px] rounded-full bg-brand-gradient"
              animate={{ height: ["20%", `${40 + ((i * 37) % 60)}%`, "25%"] }}
              transition={{ duration: 0.9 + (i % 4) * 0.15, repeat: Infinity, ease: "easeInOut", delay: i * 0.04 }}
            />
          ))}
        </div>
        <motion.div
          className="absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-blush/25 to-transparent"
          animate={{ top: ["-20%", "110%"] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-surface/90 px-2 py-0.5 text-[9px] font-medium text-fg">
          <Sparkles className="h-2.5 w-2.5 text-accent-text" />
          AI
        </span>
      </Win>
    </Stage>
  );
}

/** Presentation videos: slides advance with a progress bar. */
export function PresentationVisual() {
  const t = useTicker(2300);
  const s = t % 3;
  return (
    <Stage className="flex-col gap-3">
      <Win className="relative aspect-video w-[80%] max-w-xs overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={s}
            className="absolute inset-0 p-4"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            {s === 0 && (
              <div className="flex h-full flex-col justify-center gap-2">
                <div className="h-1.5 w-10 rounded-full bg-brand-gradient" />
                <div className="h-3 w-3/4 rounded-full bg-fg/70" />
                <Line w="55%" />
              </div>
            )}
            {s === 1 && (
              <div className="flex h-full items-end gap-2 pb-1">
                {[35, 55, 45, 80, 65].map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t bg-gradient-to-t from-pink to-blush"
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.7, delay: 0.3 + i * 0.07, ease: EASE }}
                  />
                ))}
              </div>
            )}
            {s === 2 && (
              <div className="flex h-full items-center gap-3">
                <div className="text-gradient text-3xl font-medium">3×</div>
                <div className="flex-1 space-y-1.5">
                  <Line w="90%" />
                  <Line w="70%" />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </Win>
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className={cn("h-1.5 rounded-full transition-all duration-500", i === s ? "w-5 bg-accent" : "w-1.5 bg-fg/20")} />
        ))}
      </div>
    </Stage>
  );
}

/* ═════════════════════════ Social: analytics ═════════════════════════ */

/** Website analytics: a conversion funnel plus a click heatmap. */
export function WebAnalyticsVisual() {
  const steps = [100, 68, 41, 22];
  return (
    <Stage className="gap-5">
      <div className="w-[48%] max-w-[13rem] space-y-2">
        {steps.map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            <motion.div
              className="h-5 rounded-md bg-gradient-to-r from-pink to-blush"
              style={{ opacity: 1 - i * 0.18 }}
              initial={{ width: 0 }}
              animate={{ width: `${w}%` }}
              transition={{ duration: 1, delay: i * 0.15, ease: EASE }}
            />
            <span className="font-mono text-[10px] text-muted">{w}%</span>
          </div>
        ))}
      </div>
      <Win className="relative h-[60%] w-[34%] max-w-[10rem] overflow-hidden">
        <div className="space-y-1.5 p-2.5">
          <Line w="70%" className="bg-fg/20" />
          <Line w="90%" />
          <Line w="60%" />
        </div>
        {[
          [30, 55, 1],
          [62, 38, 0.7],
          [48, 75, 0.5],
        ].map(([x, y, s], i) => (
          <motion.span
            key={i}
            className="absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ left: `${x}%`, top: `${y}%`, background: "radial-gradient(circle, rgba(255,125,180,0.7), rgba(255,52,137,0.25) 50%, transparent 70%)" }}
            animate={{ scale: [s * 0.8, s * 1.15, s * 0.8], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
      </Win>
    </Stage>
  );
}

/** Social media reports: a growth line draws in, followers tick up. */
export function SocialReportsVisual() {
  const t = useTicker(120);
  const path = "M0,70 C30,66 45,52 70,55 C95,58 110,38 140,36 C170,34 185,18 220,12";
  return (
    <Stage>
      <Win className="w-[84%] max-w-sm p-4">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="text-2xl font-medium tabular-nums tracking-tight text-fg">{(12400 + (t % 300) * 7).toLocaleString()}</span>
          <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="h-3 w-3" />
            +24%
          </span>
        </div>
        <svg viewBox="0 0 220 80" className="h-20 w-full overflow-visible">
          <defs>
            <linearGradient id="srg" x1="0" x2="1">
              <stop offset="0" stopColor="#FF3489" />
              <stop offset="1" stopColor="#FF7DB4" />
            </linearGradient>
          </defs>
          <motion.path
            d={path}
            fill="none"
            stroke="url(#srg)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0, 1, 1] }}
            transition={{ duration: 3.6, times: [0, 0.55, 1], repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </Win>
    </Stage>
  );
}

/* ═════════════════════════ Social: advertising ═════════════════════════ */

/** Ad campaigns: a deck of creatives cycles; the winner rises to the top. */
export function CampaignVisual() {
  const t = useTicker(2000);
  const cards = [0, 1, 2];
  const grads = ["from-pink/70 to-blush/50", "from-blush/60 to-pink/30", "from-fg/30 to-pink/40"];
  return (
    <Stage>
      <div className="relative h-[78%] aspect-[4/5]">
        {cards.map((c) => {
          const pos = (c - t + 300) % 3; // 0 = front
          return (
            <motion.div
              key={c}
              className="absolute inset-0 overflow-hidden rounded-xl border border-line bg-surface p-2 shadow-lg"
              animate={{ x: pos * 14, y: pos * -10, scale: 1 - pos * 0.06, zIndex: 3 - pos, opacity: 1 - pos * 0.25 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <div className={cn("h-[62%] rounded-lg bg-gradient-to-br", grads[c])} />
              <div className="mt-2 space-y-1.5">
                <Line w="80%" className="bg-fg/20" />
                <Line w="55%" />
              </div>
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                <span className="h-4 w-12 rounded bg-accent" />
                <span className="font-mono text-[9px] text-emerald-600 dark:text-emerald-400">CTR {[3.2, 4.8, 2.6][c]}%</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Stage>
  );
}

/** Paid ads: budget rebalances across platforms. */
export function PaidAdsVisual() {
  const t = useTicker(2200);
  const sets = [
    [70, 45, 55, 30],
    [50, 65, 40, 55],
    [60, 35, 75, 45],
  ];
  const vals = sets[t % sets.length];
  const rows = [
    { icon: SiFacebook, label: "Meta" },
    { icon: SiGoogleads, label: "Google" },
    { icon: SiTiktok, label: "TikTok" },
    { icon: SiYoutube, label: "YouTube" },
  ];
  return (
    <Stage>
      <Win className="w-[84%] max-w-sm space-y-2.5 p-4">
        {rows.map(({ icon: Icon, label }, i) => (
          <div key={label} className="flex items-center gap-2.5">
            <Icon className="h-3.5 w-3.5 shrink-0 text-muted" />
            <span className="w-12 text-[10px] text-muted">{label}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-fg/10">
              <motion.div className="h-full rounded-full bg-gradient-to-r from-pink to-blush" animate={{ width: `${vals[i]}%` }} transition={{ duration: 0.9, ease: EASE }} />
            </div>
          </div>
        ))}
        <div className="flex items-center justify-between border-t border-line pt-2.5">
          <span className="font-mono text-[10px] text-subtle">ROAS</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={t % 3}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="text-sm font-medium tabular-nums text-fg"
            >
              {["4.2×", "4.9×", "5.6×"][t % 3]}
            </motion.span>
          </AnimatePresence>
        </div>
      </Win>
    </Stage>
  );
}

/** Social SEO: hashtags re-rank by reach. */
export function SocialSeoVisual() {
  const t = useTicker(1800);
  const tags = ["#webdesign", "#srilanka", "#smallbusiness", "#marketing"];
  const orders = [
    [0, 1, 2, 3],
    [1, 0, 3, 2],
    [2, 1, 0, 3],
  ];
  return (
    <Stage>
      <Win className="w-[80%] max-w-xs p-3">
        <div className="mb-2.5 flex h-7 items-center gap-2 rounded-full border border-line bg-bg-soft px-3 text-[10px] text-muted">
          <Search className="h-3 w-3" />
          trending
        </div>
        <div className="space-y-1.5">
          {orders[t % orders.length].map((k, i) => (
            <motion.div key={k} layout transition={{ duration: 0.6, ease: EASE }} className="flex items-center gap-2 text-[11px]">
              <span className="w-3 font-mono text-[9px] text-subtle">{i + 1}</span>
              <span className={cn(i === 0 ? "font-medium text-accent-text" : "text-fg")}>{tags[k]}</span>
              <span className="ml-auto h-1.5 rounded-full bg-fg/10" style={{ width: `${40 - i * 8}%` }}>
                <span className="block h-full rounded-full bg-gradient-to-r from-pink to-blush" style={{ width: `${90 - i * 15}%` }} />
              </span>
            </motion.div>
          ))}
        </div>
      </Win>
    </Stage>
  );
}

/* ═════════════════════════ Social: design ═════════════════════════ */

/** Cover & banner: layers compose into a profile header. */
export function CoverVisual() {
  const t = useTicker(3200);
  return (
    <Stage>
      <div key={t} className="relative w-[88%] max-w-sm">
        <motion.div
          className="h-20 rounded-xl bg-gradient-to-r from-pink/70 via-blush/50 to-pink/30"
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.7, ease: EASE }}
        />
        <motion.div
          className="absolute left-4 top-12 h-14 w-14 rounded-full border-4 border-bg-soft bg-fg/80"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 300 }}
        />
        <motion.div className="ml-20 mt-3 space-y-1.5" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8, duration: 0.5 }}>
          <Line w="50%" className="h-2 bg-fg/30" />
          <Line w="35%" />
        </motion.div>
      </div>
    </Stage>
  );
}

/** Profile picture: one mark exported at every size. */
export function ProfileVisual() {
  const sizes = [72, 48, 30];
  return (
    <Stage className="gap-5">
      {sizes.map((s, i) => (
        <div key={s} className="flex flex-col items-center gap-2">
          <div className="relative" style={{ width: s, height: s }}>
            <motion.div
              className="absolute -inset-1 rounded-full"
              style={{ background: "conic-gradient(from 0deg, #FF3489, #FF7DB4, transparent 70%, #FF3489)" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-0 flex items-center justify-center rounded-full border-2 border-bg-soft bg-surface font-serif text-fg" style={{ fontSize: s * 0.45 }}>
              δ
            </div>
          </div>
          <span className="font-mono text-[9px] text-subtle">{[400, 200, 48][i]}px</span>
        </div>
      ))}
    </Stage>
  );
}

/** Logo design: a mark is drawn with the pen tool. */
export function LogoDesignVisual() {
  const d = "M40,90 C40,40 120,30 120,70 C120,105 70,110 70,80 C70,55 140,45 160,30";
  return (
    <Stage>
      <svg viewBox="0 0 200 120" className="h-[70%] w-[80%] max-w-xs overflow-visible">
        <defs>
          <linearGradient id="ldg" x1="0" x2="1">
            <stop offset="0" stopColor="#FF3489" />
            <stop offset="1" stopColor="#FF7DB4" />
          </linearGradient>
        </defs>
        <motion.path
          d={d}
          fill="none"
          stroke="url(#ldg)"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ duration: 4, times: [0, 0.45, 0.85, 1], repeat: Infinity, ease: "easeInOut" }}
        />
        {[
          [40, 90],
          [120, 70],
          [70, 80],
          [160, 30],
        ].map(([x, y], i) => (
          <g key={i}>
            <motion.line
              x1={x - 16}
              y1={y}
              x2={x + 16}
              y2={y}
              className="stroke-fg/30"
              strokeWidth="1"
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 4, times: [0, 0.2 + i * 0.08, 0.85, 1], repeat: Infinity }}
            />
            <motion.rect
              x={x - 3.5}
              y={y - 3.5}
              width="7"
              height="7"
              className="fill-surface stroke-fg"
              strokeWidth="1.2"
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 4, times: [0, 0.2 + i * 0.08, 0.85, 1], repeat: Infinity }}
            />
          </g>
        ))}
      </svg>
    </Stage>
  );
}

/** Content graphics: story templates flip through. */
export function GraphicsVisual() {
  const t = useTicker(1600);
  const designs = [
    "from-pink/70 to-blush/50",
    "from-fg/30 to-pink/40",
    "from-blush/60 to-pink/20",
  ];
  return (
    <Stage className="gap-2.5">
      {designs.map((g, i) => (
        <motion.div
          key={i}
          className={cn("relative h-[74%] aspect-[9/16] overflow-hidden rounded-lg bg-gradient-to-b p-2 shadow-md", g)}
          animate={{ rotateY: t % 3 === i ? [0, 180, 360] : 0, y: t % 3 === i ? -6 : 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          style={{ transformPerspective: 600 }}
        >
          <div className="h-1 w-6 rounded-full bg-white/80" />
          <div className="absolute inset-x-2 bottom-2 space-y-1">
            <div className="h-1.5 w-[80%] rounded-full bg-white/90" />
            <div className="h-1.5 w-[55%] rounded-full bg-white/60" />
          </div>
        </motion.div>
      ))}
    </Stage>
  );
}

/* ═════════════════════════ About: values ═════════════════════════ */

/** Results-driven: a dart lands dead centre, the rings pulse. */
export function ResultsVisual() {
  const t = useTicker(2400);
  return (
    <Stage>
      <div className="relative h-36 w-36">
        {[1, 0.7, 0.4].map((s, i) => (
          <motion.div
            key={`${i}-${t}`}
            className={cn("absolute inset-0 m-auto rounded-full border", i === 2 ? "border-transparent bg-brand-gradient" : "border-line-strong")}
            style={{ width: `${s * 100}%`, height: `${s * 100}%` }}
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 0.5, delay: 0.7 + i * 0.06 }}
          />
        ))}
        <motion.div
          key={`dart${t}`}
          className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg shadow"
          initial={{ x: 120, y: -90, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.5, 0, 0.75, 0] }}
        />
      </div>
    </Stage>
  );
}

/** Fast delivery: a 6-week timeline races to launch. */
export function FastVisual() {
  return (
    <Stage className="px-8">
      <div className="w-full max-w-sm">
        <div className="relative h-1.5 rounded-full bg-fg/10">
          <div className="absolute inset-y-0 left-1/2 right-0 rounded-full bg-accent-soft" />
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-brand-gradient"
            animate={{ width: ["0%", "100%", "100%"] }}
            transition={{ duration: 3.2, times: [0, 0.75, 1], repeat: Infinity, ease: "easeInOut" }}
          />
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-bg-soft bg-fg/30" style={{ left: `${(i + 1) * (100 / 6)}%` }} />
          ))}
        </div>
        <div className="mt-3 flex justify-between font-mono text-[9px] text-subtle">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className={cn(i >= 3 && "text-accent-text")}>W{i + 1}</span>
          ))}
        </div>
        <div className="mt-5 flex justify-end">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[10px] text-fg">
            <Rocket className="h-3 w-3 text-accent-text" />
            Launch
          </span>
        </div>
      </div>
    </Stage>
  );
}

/** Transparent pricing: 20% upfront, 80% on delivery. */
export function PricingVisual() {
  return (
    <Stage className="px-8">
      <div className="w-full max-w-sm">
        <div className="flex h-12 gap-1.5">
          <motion.div
            className="flex items-center justify-center rounded-xl bg-accent text-sm font-medium text-on-accent"
            initial={{ width: 0 }}
            animate={{ width: "20%" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            20%
          </motion.div>
          <motion.div
            className="flex items-center justify-center rounded-xl border border-line-strong bg-surface text-sm font-medium text-fg"
            initial={{ width: 0 }}
            animate={{ width: "80%" }}
            transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
          >
            80%
          </motion.div>
        </div>
        <div className="mt-3 flex font-mono text-[10px] text-muted">
          <span className="w-[20%]">upfront</span>
          <span className="pl-2">on delivery</span>
        </div>
      </div>
    </Stage>
  );
}

/* ═════════════════════════ Social: packages ═════════════════════════ */

const CADENCE: Record<number, number[]> = {
  3: [0, 2, 4],
  5: [0, 1, 2, 3, 4],
  7: [0, 1, 2, 3, 4, 5, 6],
};

/** Posting cadence on a 4-week calendar (3/week, 5/week or daily). */
export function CadenceVisual({ perWeek }: { perWeek: 3 | 5 | 7 }) {
  const days = CADENCE[perWeek];
  return (
    <Stage>
      <div className="w-[78%] max-w-[15rem]">
        <div className="mb-1.5 grid grid-cols-7 gap-1.5 text-center font-mono text-[9px] text-subtle">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 28 }).map((_, i) => {
            const on = days.includes(i % 7);
            return (
              <motion.span
                key={i}
                className={cn("aspect-square rounded-md", on ? "bg-brand-gradient" : "border border-line bg-surface")}
                initial={on ? { scale: 0, opacity: 0 } : false}
                animate={on ? { scale: 1, opacity: 1 } : undefined}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.025, ease: EASE }}
              />
            );
          })}
        </div>
        <p className="mt-3 text-center font-mono text-[10px] text-muted">
          {perWeek === 7 ? "daily" : `${perWeek} / week`}
        </p>
      </div>
    </Stage>
  );
}

/* ═════════════════════════ AI solutions ═════════════════════════ */

const CHAT: { from: "user" | "bot"; text: string }[] = [
  { from: "user", text: "Do you build online stores?" },
  { from: "bot", text: "Yes! Secure checkout, payments and inventory included. Want a free quote?" },
  { from: "user", text: "Yes please" },
  { from: "bot", text: "Great, what's the best email to reach you?" },
];

/** Website chatbot: a visitor asks, the bot types and answers. */
export function ChatbotVisual() {
  const t = useTicker(1300);
  // per message: show "typing" for bot turns, then the message; hold at the end, loop
  const step = t % (CHAT.length * 2 + 3);
  const shown = Math.min(Math.floor((step + 1) / 2), CHAT.length);
  const typing = step % 2 === 0 && shown < CHAT.length && CHAT[shown].from === "bot";
  return (
    <Stage>
      <Win className="flex h-[88%] w-[86%] max-w-sm flex-col overflow-hidden">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-on-accent">
            <Sparkles className="h-3 w-3" />
          </span>
          <span className="text-[11px] font-medium text-fg">Synapse Assistant</span>
          <span className="ml-auto flex items-center gap-1 text-[9px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> online
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-end gap-1.5 p-3">
          <AnimatePresence initial={false}>
            {CHAT.slice(0, shown).map((m, i) => (
              <motion.div
                key={`${t - step}-${i}`}
                layout
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, ease: EASE }}
                className={cn(
                  "max-w-[82%] rounded-2xl px-2.5 py-1.5 text-[10.5px] leading-snug",
                  m.from === "user" ? "self-end rounded-br-md bg-accent text-on-accent" : "self-start rounded-bl-md bg-fg/[0.06] text-fg"
                )}
              >
                {m.text}
              </motion.div>
            ))}
            {typing && (
              <motion.div
                key="typing"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex gap-1 self-start rounded-2xl rounded-bl-md bg-fg/[0.06] px-3 py-2"
              >
                {[0, 1, 2].map((d) => (
                  <motion.span
                    key={d}
                    className="h-1.5 w-1.5 rounded-full bg-muted"
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.12 }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Win>
    </Stage>
  );
}

/** Workflow automation: an enquiry flows through AI into your tools. */
export function AutomationVisual() {
  const t = useTicker(2600);
  const outputs = ["CRM", "Email", "Sheet"];
  return (
    <Stage className="gap-0 px-6">
      <div className="flex w-full max-w-md items-center">
        {/* trigger */}
        <Win className="flex shrink-0 flex-col items-center gap-1 px-3 py-2.5">
          <span className="font-mono text-[9px] text-subtle">trigger</span>
          <span className="text-[11px] font-medium text-fg">New enquiry</span>
        </Win>
        {/* wire 1 */}
        <div className="relative mx-1 h-px flex-1 bg-line-strong">
          <motion.span
            key={`a${t}`}
            className="absolute -top-1 h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_rgba(255,52,137,0.8)]"
            initial={{ left: "0%" }}
            animate={{ left: "100%" }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
          />
        </div>
        {/* AI node */}
        <motion.div
          key={`ai${t}`}
          animate={{ scale: [1, 1, 1.08, 1] }}
          transition={{ duration: 1.2, times: [0, 0.55, 0.7, 1] }}
          className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-[0_10px_30px_-8px_rgba(255,52,137,0.7)]"
        >
          <Sparkles className="h-4 w-4" />
          <span className="mt-0.5 text-[9px] font-semibold">AI</span>
        </motion.div>
        {/* fan-out */}
        <div className="ml-1 flex flex-1 flex-col gap-2">
          {outputs.map((o, i) => (
            <div key={o} className="flex items-center">
              <div className="relative h-px flex-1 bg-line-strong">
                <motion.span
                  key={`b${t}-${i}`}
                  className="absolute -top-1 h-2 w-2 rounded-full bg-accent"
                  initial={{ left: "0%", opacity: 0 }}
                  animate={{ left: "100%", opacity: [0, 1, 1] }}
                  transition={{ duration: 0.6, delay: 0.9 + i * 0.12, ease: "easeInOut" }}
                />
              </div>
              <Win className="ml-1 flex w-16 items-center justify-between px-2 py-1">
                <span className="text-[10px] text-fg">{o}</span>
                <motion.span
                  key={`c${t}-${i}`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.5 + i * 0.12, type: "spring", stiffness: 400, damping: 15 }}
                  className="flex h-3 w-3 items-center justify-center rounded-full bg-emerald-500 text-white"
                >
                  <Check className="h-2 w-2" strokeWidth={3} />
                </motion.span>
              </Win>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}
