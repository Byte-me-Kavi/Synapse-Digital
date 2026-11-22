"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { SERVICE_SHAPES } from "@/components/neural/shapes";
import { cn } from "@/lib/utils";

const NeuralCanvas = dynamic(() => import("@/components/neural/NeuralCanvas"), { ssr: false });

export interface MorphService {
  id: string;
  title: string;
  description: string;
  detail?: string;
  included: string[];
  href: string;
  cta?: string;
}

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * "What We Do": natural scrolling through one panel per service while the
 * hero's neurons (sticky beside them) re-form into a shape for each service.
 */
export default function ServicesMorph({ services, index = "01" }: { services: MorphService[]; index?: string }) {
  const [active, setActive] = useState(0);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const n = services.length;

  // A panel becomes active when it crosses the middle of the viewport
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = panelRefs.current.indexOf(e.target as HTMLElement);
          if (i >= 0) setActive(i);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    panelRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [n]);

  const goTo = (i: number) => panelRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <section id="services" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="container-x">
        {/* Heading */}
        <div className="mb-12 grid gap-8 md:mb-16 lg:grid-cols-2 lg:items-end">
          <SectionHeading
            index={index}
            eyebrow="Services"
            lead="What"
            accent="We Do"
            description="Everything you need to grow your business online"
          />
          <Reveal delay={0.15} className="lg:justify-self-end">
            <button
              type="button"
              onClick={() => goTo(0)}
              className="group inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-fg"
            >
              <span className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-line-strong">
                <ArrowDown className="h-4 w-4 animate-[scroll-nudge_2s_ease-in-out_infinite]" />
              </span>
              Scroll to explore {n} services
            </button>
          </Reveal>
        </div>

        <div className="relative grid gap-x-16 lg:grid-cols-[1fr_1fr]">
          {/* Sticky neural visual */}
          <div className="sticky top-16 z-10 -mx-5 self-start mb-4 bg-bg/85 px-5 pb-2 pt-3 backdrop-blur-md sm:-mx-8 sm:px-8 lg:order-2 lg:top-0 lg:mx-0 lg:mb-0 lg:flex lg:h-screen lg:items-center lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <div className="relative w-full">
              <div className="relative h-[210px] sm:h-[300px] lg:h-[min(520px,58vh)]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-[12%] rounded-full opacity-20 blur-[90px] dark:opacity-30"
                  style={{ background: "radial-gradient(closest-side, #FF3489, #FF7DB4 70%, transparent)" }}
                />
                <NeuralCanvas
                  shapes={SERVICE_SHAPES}
                  active={active}
                  idle={false}
                  fit={1.12}
                  count={{ desktop: 2200, mobile: 1000 }}
                  label={`Dots forming an illustration of ${services[active].title}`}
                />
              </div>

              {/* Step navigation */}
              <ol className="mt-2 flex items-center gap-1.5 lg:mt-8 lg:flex-col lg:items-stretch lg:gap-0 lg:border-l lg:border-line">
                {services.map((s, i) => {
                  const on = i === active;
                  return (
                    <li key={s.id} className="flex-1 lg:flex-none">
                      <button
                        type="button"
                        onClick={() => goTo(i)}
                        aria-current={on ? "step" : undefined}
                        aria-label={`Go to ${s.title}`}
                        className="group relative flex w-full items-center gap-3 py-1 lg:-ml-px lg:py-2 lg:pl-5"
                      >
                        {/* mobile: segmented bar */}
                        <span
                          className={cn(
                            "h-1 w-full rounded-full transition-colors duration-500 lg:hidden",
                            i <= active ? "bg-brand-gradient" : "bg-line-strong"
                          )}
                        />
                        {/* desktop: labelled list */}
                        <span
                          className={cn(
                            "absolute inset-y-0 left-0 hidden w-px transition-colors duration-500 lg:block",
                            on ? "bg-accent" : "bg-transparent"
                          )}
                        />
                        <span className={cn("eyebrow hidden lg:inline", on && "text-accent-text")}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "hidden text-sm transition-colors duration-300 lg:inline",
                            on ? "text-fg" : "text-subtle group-hover:text-muted"
                          )}
                        >
                          {s.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Service panels */}
          <div className="lg:order-1">
            {services.map((s, i) => {
              const on = i === active;
              return (
                <article
                  key={s.id}
                  id={s.id}
                  ref={(el) => {
                    panelRefs.current[i] = el;
                  }}
                  className="flex scroll-mt-28 flex-col justify-center border-t border-line py-14 first:border-t-0 lg:min-h-[64vh] lg:py-16"
                >
                  <motion.div
                    animate={{ opacity: on ? 1 : 0.35 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <div className="mb-6 flex items-center gap-3">
                      <span className="eyebrow text-accent-text">
                        {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                      </span>
                      <span className="h-px w-10 bg-line-strong" />
                    </div>
                    <h3 className="text-3xl font-medium tracking-[-0.035em] text-fg sm:text-4xl lg:text-5xl">
                      {s.title}
                    </h3>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg/80 md:text-xl">{s.description}</p>
                    {s.detail && <p className="mt-4 max-w-xl leading-relaxed text-muted">{s.detail}</p>}

                    <div className="mt-8">
                      <ul className="space-y-3">
                        {s.included.map((item, k) => (
                          <motion.li
                            key={item}
                            initial={false}
                            animate={{ opacity: on ? 1 : 0.6, x: on ? 0 : -4 }}
                            transition={{ duration: 0.5, delay: on ? k * 0.04 : 0, ease: EASE }}
                            className="flex items-start gap-2.5 text-[0.95rem] text-fg/85"
                          >
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                              <Check className="h-3 w-3" strokeWidth={2.5} />
                            </span>
                            {item}
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <Link
                        href={s.href}
                        className="group/l mt-9 inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-transparent hover:bg-accent hover:text-on-accent"
                      >
                        {s.cta ?? "Learn More"}
                        <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover/l:translate-x-1" />
                    </Link>
                  </motion.div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
