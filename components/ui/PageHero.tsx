"use client";

import { motion } from "framer-motion";
import Headline from "./Headline";
import Aurora from "./Aurora";
import EmblemWatermark from "@/components/ui/EmblemWatermark";
import { EASE_OUT_EXPO } from "@/components/motion/Reveal";
import { getIntroDelay } from "@/components/IntroOverlay";
import { useState } from "react";

interface PageHeroProps {
  eyebrow: string;
  lead?: string;
  accent?: string;
  trail?: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
  compact?: boolean;
}

export default function PageHero({ eyebrow, lead, accent, trail, description, children, compact }: PageHeroProps) {
  const [d] = useState(getIntroDelay);
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <Aurora intensity="sm" />
      <EmblemWatermark className="-right-28 top-28 lg:-right-12" size="h-[30rem]" drift={50} />
      <div className={`container-x relative ${compact ? "pb-12 pt-36 md:pt-44" : "pb-20 pt-36 md:pb-28 md:pt-48"}`}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: d, ease: EASE_OUT_EXPO }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient animate-pulse-dot" />
          <span className="eyebrow text-muted">{eyebrow}</span>
        </motion.div>

        <Headline
          as="h1"
          immediate
          delay={d + 0.1}
          lead={lead}
          accent={accent}
          trail={trail}
          className="max-w-5xl text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-[5.25rem]"
        />

        {description && (
          <motion.p
            // Visible from the first frame (no opacity fade) so it can count as LCP
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: d + 0.3, ease: EASE_OUT_EXPO }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
          >
            {description}
          </motion.p>
        )}

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: d + 0.6, ease: EASE_OUT_EXPO }}
            className="mt-12"
          >
            {children}
          </motion.div>
        )}
      </div>
      <div aria-hidden className="container-x">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      </div>
    </section>
  );
}
