import Button from "@/components/Button";
import { Magnetic, Reveal } from "@/components/motion/Reveal";
import Headline from "./Headline";
import Logo from "@/components/Logo";
import EmblemWatermark from "@/components/ui/EmblemWatermark";

interface CTAProps {
  lead: string;
  accent: string;
  trail?: string;
  description: React.ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}

export default function CTASection({ lead, accent, trail, description, primary, secondary }: CTAProps) {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-[2rem] border border-line bg-surface px-6 py-16 text-center shadow-[var(--shadow-card)] sm:px-12 md:py-24">
            {/* soft brand glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-full h-[28rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[100px] dark:opacity-40"
              style={{ background: "radial-gradient(closest-side, #FF3489, #FF7DB4 60%, transparent)" }}
            />
            <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
            <EmblemWatermark className="-bottom-28 -left-20" size="h-[22rem]" drift={30} />

            <div className="relative">
              <Logo variant="emblem" className="mx-auto mb-10 h-8 opacity-90" sizes="80px" />
              <Headline
                lead={lead}
                accent={accent}
                trail={trail}
                className="mx-auto max-w-3xl text-4xl leading-[1.04] sm:text-5xl lg:text-6xl"
              />
              <Reveal delay={0.2}>
                <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">{description}</p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Magnetic>
                    <Button href={primary.href} size="lg" arrow>
                      {primary.label}
                    </Button>
                  </Magnetic>
                  {secondary && (
                    <Button href={secondary.href} size="lg" variant="secondary">
                      {secondary.label}
                    </Button>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
