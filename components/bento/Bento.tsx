"use client";

import { MotionConfig, motion, useInView } from "framer-motion";
import { Check } from "lucide-react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { staggerChild } from "@/components/motion/Reveal";

/* ───────────── Layout patterns ───────────── */

type Item = { span: string; side: boolean };

/** Uneven bento patterns so rows don't read as a flat wall of equal cards. */
export function bentoLayout(count: number): { grid: string; items: Item[] } {
  if (count === 4)
    return {
      grid: "md:grid-cols-2 lg:grid-cols-6",
      items: [
        { span: "lg:col-span-4", side: true },
        { span: "lg:col-span-2", side: false },
        { span: "lg:col-span-2", side: false },
        { span: "lg:col-span-4", side: true },
      ],
    };
  if (count === 3)
    return {
      grid: "md:grid-cols-2 lg:grid-cols-5",
      items: [
        { span: "lg:col-span-3", side: false },
        { span: "lg:col-span-2", side: false },
        { span: "md:col-span-2 lg:col-span-5", side: true },
      ],
    };
  return { grid: "md:grid-cols-2", items: Array.from({ length: count }, () => ({ span: "", side: false })) };
}

export function BentoGrid({ count, children, className }: { count: number; children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={cn("grid gap-4", bentoLayout(count).grid, className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
    >
      {children}
    </motion.div>
  );
}

/* ───────────── Visual frame: only animates while on screen ───────────── */

export function VisualFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("relative isolate overflow-hidden rounded-2xl border border-line bg-bg-soft", className)}
    >
      <div className="bg-grid absolute inset-0 opacity-70" />
      <div
        className="absolute inset-0 opacity-60 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(60% 70% at 50% 110%, rgba(255,52,137,0.14), transparent 70%), radial-gradient(40% 40% at 100% 0%, rgba(255,125,180,0.1), transparent 70%)",
        }}
      />
      <MotionConfig reducedMotion="user">{inView ? children : null}</MotionConfig>
    </div>
  );
}

/* ───────────── Card ───────────── */

interface BentoCardProps {
  index: number;
  count: number;
  title: string;
  description: string;
  features?: string[];
  featuresLabel?: string;
  /** "tags" = compact chips; "list" = checklist (better for package inclusions) */
  featureStyle?: "tags" | "list";
  visual: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Override the pattern's orientation */
  side?: boolean;
}

export function BentoCard({
  index,
  count,
  title,
  description,
  features,
  featuresLabel,
  featureStyle = "tags",
  visual,
  className,
  style,
  side: sideOverride,
}: BentoCardProps) {
  const layout = bentoLayout(count).items[index] ?? { span: "", side: false };
  const side = sideOverride ?? layout.side;

  return (
    <motion.article
      variants={staggerChild}
      style={style}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={cn(
        "spotlight ring-gradient group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface p-2 shadow-[var(--shadow-card)] transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-line-strong",
        side && "lg:flex-row-reverse",
        layout.span,
        className
      )}
    >
      <VisualFrame className={cn("h-56 shrink-0 sm:h-60", side && "lg:h-auto lg:min-h-72 lg:w-[54%]")}>{visual}</VisualFrame>

      <div className={cn("flex flex-1 flex-col p-5 pt-6 sm:p-6", side && "lg:justify-center lg:p-8")}>
        <span className="eyebrow mb-4 text-accent-text">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="text-2xl font-medium tracking-[-0.025em] text-fg md:text-[1.7rem]">{title}</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted">{description}</p>

        {features && features.length > 0 && (
          <div className={cn("mt-auto pt-6", side && "lg:mt-0 lg:pt-8")}>
            {featuresLabel && <p className="eyebrow mb-3">{featuresLabel}</p>}
            {featureStyle === "tags" ? (
              <ul className="flex flex-wrap gap-1.5">
                {features.map((f) => (
                  <li
                    key={f}
                    className="rounded-full border border-line bg-bg-soft px-3 py-1 text-[0.8rem] text-muted transition-colors duration-300 group-hover:border-line-strong group-hover:text-fg"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-2.5">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" strokeWidth={2} />
                    {f}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
