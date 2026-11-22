"use client";

import { motion, useInView } from "framer-motion";
import { Globe } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { SiLinkedin } from "react-icons/si";
import { cn } from "@/lib/utils";

export interface Leader {
  name: string;
  role: string;
  photo: string;
  linkedin: string;
  website?: string;
}

const EASE = [0.16, 1, 0.3, 1] as const;

/** Round portrait with a slowly rotating brand ring; colours in on hover. */
function Avatar({ leader, size, delay }: { leader: Leader; size: number; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className="group relative z-10 shrink-0"
      style={{ width: size, height: size }}
    >
      <motion.div
        aria-hidden
        className="absolute -inset-[5px] rounded-full opacity-70 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "conic-gradient(from 0deg, #FF3489, #FF7DB4, transparent 55%, #FF3489)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute -inset-[1px] rounded-full bg-bg" />
      <div className="absolute inset-[3px] overflow-hidden rounded-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
        <Image
          src={leader.photo}
          alt={`${leader.name}, ${leader.role}`}
          fill
          sizes={`${size}px`}
          className="object-cover grayscale transition-[filter] duration-700 group-hover:grayscale-0"
        />
      </div>
    </motion.div>
  );
}

function Details({ leader, delay }: { leader: Leader; delay: number }) {
  const btn =
    "inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-transparent hover:bg-accent hover:text-on-accent";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className="flex flex-col items-center text-center"
    >
      <h3 className="text-xl font-medium tracking-[-0.02em] text-fg">{leader.name}</h3>
      <p className="mt-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-text">{leader.role}</p>
      <div className="mt-4 flex gap-2">
        {leader.website && (
          <a href={leader.website} target="_blank" rel="noopener noreferrer" aria-label={`${leader.name}'s website`} className={btn}>
            <Globe className="h-4 w-4" />
          </a>
        )}
        <a href={leader.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${leader.name} on LinkedIn`} className={btn}>
          <SiLinkedin className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.div>
  );
}

/** Dashed "synapse" between two leaders with a signal pulse travelling along it. */
function Synapse({ vertical, reverse, delay }: { vertical?: boolean; reverse?: boolean; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const from = reverse ? "100%" : "0%";
  const to = reverse ? "0%" : "100%";
  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("relative", vertical ? "mx-auto h-14 w-px" : "h-px flex-1 self-center")}
    >
      <motion.div
        className={cn(
          "absolute inset-0",
          vertical
            ? "bg-[repeating-linear-gradient(to_bottom,var(--border-strong)_0_6px,transparent_6px_12px)]"
            : "bg-[repeating-linear-gradient(to_right,var(--border-strong)_0_6px,transparent_6px_12px)]"
        )}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: EASE }}
        style={{ originX: reverse ? 1 : 0, originY: 0 }}
      />
      {inView && (
        <motion.span
          className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_3px_rgba(255,52,137,0.55)]"
          style={vertical ? { left: "50%" } : { top: "50%" }}
          initial={vertical ? { top: from, opacity: 0 } : { left: from, opacity: 0 }}
          animate={vertical ? { top: [from, to], opacity: [0, 1, 1, 0] } : { left: [from, to], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.8, delay: delay + 0.8, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
        />
      )}
    </div>
  );
}

/**
 * Leadership presented as a small neural network: the CEO at the centre,
 * linked to the CTO and CPO by synapses that carry travelling signals.
 * Expects leaders in the order [CEO, CTO, CPO].
 */
export default function LeaderNetwork({ leaders }: { leaders: [Leader, Leader, Leader] }) {
  const [ceo, cto, cpo] = leaders;
  return (
    <>
      {/* Desktop / tablet: horizontal network */}
      <div className="hidden md:block">
        <div className="mx-auto flex max-w-4xl items-center">
          <Avatar leader={cto} size={148} delay={0.2} />
          <Synapse reverse delay={0.35} />
          <Avatar leader={ceo} size={188} delay={0} />
          <Synapse delay={0.35} />
          <Avatar leader={cpo} size={148} delay={0.2} />
        </div>
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-[148px_1fr_188px_1fr_148px]">
          <Details leader={cto} delay={0.3} />
          <span />
          <Details leader={ceo} delay={0.15} />
          <span />
          <Details leader={cpo} delay={0.3} />
        </div>
      </div>

      {/* Mobile: vertical chain, CEO first */}
      <div className="flex flex-col items-center md:hidden">
        <Avatar leader={ceo} size={160} delay={0} />
        <div className="mt-5">
          <Details leader={ceo} delay={0.1} />
        </div>
        {[cto, cpo].map((l, i) => (
          <div key={l.name} className="flex flex-col items-center">
            <div className="my-4">
              <Synapse vertical delay={0.2 + i * 0.1} />
            </div>
            <Avatar leader={l} size={128} delay={0.1} />
            <div className="mt-5">
              <Details leader={l} delay={0.15} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
