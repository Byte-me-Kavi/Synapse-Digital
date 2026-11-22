"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface LegalShellProps {
  lead: string;
  accent: string;
  lastUpdated: string;
  children: React.ReactNode;
  callout?: { title: string; body: React.ReactNode };
}

type TocItem = { id: string; label: string };

/** Shared layout for legal pages: hero, sticky table of contents, readable prose column. */
export default function LegalShell({ lead, accent, lastUpdated, children, callout }: LegalShellProps) {
  const articleRef = useRef<HTMLElement>(null);
  const [toc, setToc] = useState<TocItem[]>([]);
  const [active, setActive] = useState<string | null>(null);

  // Build the TOC from the rendered h2s and track which one is in view
  useEffect(() => {
    const el = articleRef.current;
    if (!el) return;
    const headings = Array.from(el.querySelectorAll("h2"));
    const items = headings.map((h, i) => {
      if (!h.id) h.id = `section-${i + 1}`;
      return { id: h.id, label: h.textContent ?? "" };
    });
    setToc(items);

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    headings.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <PageHero eyebrow="Legal" lead={lead} accent={accent} description={`Last Updated: ${lastUpdated}`} compact />

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-20">
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-32">
              <p className="eyebrow mb-5">On this page</p>
              <ul className="space-y-1 border-l border-line">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      className={cn(
                        "-ml-px block border-l py-1.5 pl-4 text-sm leading-snug transition-colors duration-300",
                        active === t.id ? "border-accent text-fg" : "border-transparent text-subtle hover:text-fg"
                      )}
                    >
                      {t.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article ref={articleRef} className="legal-prose max-w-3xl">
            {callout && (
              <Reveal>
                <div className="mb-14 flex gap-4 rounded-2xl border border-accent/30 bg-accent-soft p-6 md:p-8">
                  <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-accent-text" />
                  <div>
                    <p className="mb-2 text-xl font-medium tracking-[-0.02em] text-fg">{callout.title}</p>
                    <p className="!mb-0 text-lg">{callout.body}</p>
                  </div>
                </div>
              </Reveal>
            )}
            {children}
          </article>
        </div>
      </section>
    </>
  );
}

export function LegalSection({ children }: { children: React.ReactNode }) {
  return (
    <Reveal y={16} className="border-t border-line py-10 first:border-t-0 first:pt-0">
      {children}
    </Reveal>
  );
}
