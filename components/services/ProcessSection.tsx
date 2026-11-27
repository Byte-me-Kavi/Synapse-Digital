import type { LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export interface Step {
  icon: LucideIcon;
  title: string;
  text: string;
}

/** Numbered steps in a hairline grid. */
export default function ProcessSection({
  index,
  lead = "How It",
  accent = "Works",
  steps,
}: {
  index?: string;
  lead?: string;
  accent?: string;
  steps: Step[];
}) {
  const cols = steps.length >= 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeading index={index} eyebrow="Process" lead={lead} accent={accent} className="mb-14 md:mb-16" />
        <Stagger className={`grid gap-px overflow-hidden rounded-3xl border border-line bg-line ${cols}`}>
          {steps.map(({ icon: Icon, title, text }, i) => (
            <StaggerItem key={title} className="bg-bg p-8">
              <div className="mb-10 flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="serif-accent text-4xl text-line-strong">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mb-2 text-xl font-medium tracking-[-0.02em] text-fg">{title}</h3>
              <p className="leading-relaxed text-muted">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
