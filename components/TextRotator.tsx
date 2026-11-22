"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TextRotatorProps {
  texts: string[];
  className?: string;
  interval?: number;
  startDelay?: number;
}

/** Cycles through lines with a soft rise + blur cross-fade. */
export default function TextRotator({ texts, className, interval = 4200, startDelay = 0 }: TextRotatorProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let id: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      id = setInterval(() => setIndex((i) => (i + 1) % texts.length), interval);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [texts.length, interval, startDelay]);

  return (
    <span className={cn("relative grid", className)} aria-live="polite">
      {/* Reserve the height of the longest line so nothing jumps */}
      {texts.map((t) => (
        <span key={t} aria-hidden className="invisible col-start-1 row-start-1">
          {t}
        </span>
      ))}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={index}
          className="col-start-1 row-start-1"
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {texts[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
