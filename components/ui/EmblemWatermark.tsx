"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Logo from "@/components/Logo";
import { cn } from "@/lib/utils";

interface EmblemWatermarkProps {
  /** Positioning classes, e.g. "-bottom-24 -right-16" */
  className?: string;
  /** Height of the emblem, e.g. "h-[26rem]" */
  size?: string;
  /** Vertical parallax travel in px while the section scrolls past */
  drift?: number;
  /** Show on small screens too (hidden below md by default) */
  mobile?: boolean;
}

/**
 * Oversized, very faint Synapse emblem used as a background watermark.
 * The parent section needs `relative overflow-hidden`.
 */
export default function EmblemWatermark({
  className,
  size = "h-[26rem]",
  drift = 60,
  mobile = false,
}: EmblemWatermarkProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [drift, -drift]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none absolute select-none opacity-[0.045] dark:opacity-[0.05]",
        mobile ? "block" : "hidden md:block",
        className
      )}
    >
      <motion.div style={{ y }}>
        <Logo variant="emblem" className={size} sizes="800px" alt="" />
      </motion.div>
    </div>
  );
}
