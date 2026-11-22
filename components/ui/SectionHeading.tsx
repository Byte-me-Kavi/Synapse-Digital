import { Reveal } from "@/components/motion/Reveal";
import Headline from "./Headline";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  lead?: string;
  accent?: string;
  trail?: string;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  breakBeforeAccent?: boolean;
}

export default function SectionHeading({
  index,
  eyebrow,
  lead,
  accent,
  trail,
  description,
  align = "left",
  className,
  breakBeforeAccent,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn("flex flex-col gap-5", centered && "items-center text-center", className)}>
      {(index || eyebrow) && (
        <Reveal y={10}>
          <div className={cn("flex items-center gap-3", centered && "justify-center")}>
            {index && <span className="eyebrow text-accent-text">{index}</span>}
            {index && eyebrow && <span className="h-px w-8 bg-line-strong" />}
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          </div>
        </Reveal>
      )}
      <Headline
        lead={lead}
        accent={accent}
        trail={trail}
        breakBeforeAccent={breakBeforeAccent}
        className="text-[2.25rem] leading-[1.04] sm:text-5xl lg:text-[3.5rem]"
      />
      {description && (
        <Reveal delay={0.15}>
          <p className={cn("max-w-2xl text-base leading-relaxed text-muted md:text-lg", centered && "mx-auto")}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
