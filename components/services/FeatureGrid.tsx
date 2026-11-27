import type { LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

/** Icon + title + text cards. */
export default function FeatureGrid({
  index,
  eyebrow,
  lead,
  accent,
  description,
  items,
  soft,
  id,
}: {
  index?: string;
  eyebrow: string;
  lead: string;
  accent: string;
  description?: string;
  items: Feature[];
  soft?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-24 md:py-32", soft && "border-y border-line bg-bg-soft")}>
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow={eyebrow}
          lead={lead}
          accent={accent}
          description={description}
          className="mb-14 md:mb-16"
        />
        <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, description: d }) => (
            <StaggerItem key={title} className="h-full">
              <SpotlightCard className="group h-full p-7">
                <span className="mb-8 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-fg transition-colors duration-500 group-hover:border-transparent group-hover:bg-accent group-hover:text-on-accent">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                </span>
                <h3 className="mb-2 text-xl font-medium tracking-[-0.02em] text-fg">{title}</h3>
                <p className="leading-relaxed text-muted">{d}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
