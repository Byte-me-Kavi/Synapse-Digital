"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import EmblemWatermark from "@/components/ui/EmblemWatermark";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export interface FAQ {
  q: string;
  a: string;
}

const EASE = [0.16, 1, 0.3, 1] as const;

/** FAQ accordion. Every answer is always in the HTML (crawlable); closed ones collapse to zero height. */
export function FAQList({ faqs, idPrefix = "faq" }: { faqs: FAQ[]; idPrefix?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Stagger className="border-t border-line">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <StaggerItem key={f.q}>
            <div className="border-b border-line">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`${idPrefix}-${i}`}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-lg font-medium tracking-[-0.015em] text-fg md:text-xl">{f.q}</span>
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isOpen
                        ? "rotate-45 border-transparent bg-accent text-on-accent"
                        : "border-line text-muted group-hover:border-line-strong group-hover:text-fg"
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
              </h3>
              <motion.div
                id={`${idPrefix}-${i}`}
                role="region"
                aria-hidden={!isOpen}
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="overflow-hidden"
              >
                <p className="max-w-2xl pb-7 leading-relaxed text-muted">{f.a}</p>
              </motion.div>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}

export default function FAQSection({ faqs, index }: { faqs: FAQ[]; index?: string }) {
  return (
    <section className="relative overflow-hidden border-t border-line bg-bg-soft py-24 md:py-32">
      <EmblemWatermark className="-bottom-24 -left-24" size="h-[26rem]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <SectionHeading
          index={index}
          eyebrow="FAQ"
          lead="Common"
          accent="Questions"
          className="lg:sticky lg:top-32 lg:self-start"
        />
        <FAQList faqs={faqs} />
      </div>
    </section>
  );
}
