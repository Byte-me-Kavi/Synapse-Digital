import { RevealText } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface HeadlineProps {
  as?: "h1" | "h2" | "h3";
  /** Plain lead text */
  lead?: string;
  /** Emphasised words — set in italic serif with the brand gradient */
  accent?: string;
  /** Text after the accent (e.g. punctuation) */
  trail?: string;
  className?: string;
  immediate?: boolean;
  delay?: number;
  /** Put the accent on its own line */
  breakBeforeAccent?: boolean;
}

const STAGGER = 0.06;

export default function Headline({
  as: Tag = "h2",
  lead,
  accent,
  trail,
  className,
  immediate,
  delay = 0,
  breakBeforeAccent,
}: HeadlineProps) {
  const leadWords = lead ? lead.split(" ").length : 0;
  const accentWords = accent ? accent.split(" ").length : 0;
  return (
    <Tag className={cn("font-medium tracking-[-0.035em] text-fg text-balance", className)}>
      {lead && <RevealText text={lead} immediate={immediate} delay={delay} stagger={STAGGER} />}
      {lead && accent && (breakBeforeAccent ? <br /> : " ")}
      {accent && (
        <RevealText
          text={accent}
          immediate={immediate}
          delay={delay + leadWords * STAGGER}
          stagger={STAGGER}
          wordClassName="serif-accent text-gradient text-[1.08em] leading-[0.9]"
        />
      )}
      {/* Punctuation hugs the accent; words get a space */}
      {accent && trail && /^[A-Za-z0-9]/.test(trail) && " "}
      {trail && (
        <RevealText
          text={trail}
          immediate={immediate}
          delay={delay + (leadWords + accentWords) * STAGGER}
          stagger={STAGGER}
        />
      )}
    </Tag>
  );
}
