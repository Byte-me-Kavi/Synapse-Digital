"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/ui/CTASection";
import { CATEGORY_LABEL, PROJECTS, type ProjectCategory } from "@/lib/projects";
import { cn } from "@/lib/utils";

const filters: { value: "all" | "social" | ProjectCategory; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "web", label: "Websites" },
  { value: "social", label: "Social Media" },
  { value: "landing", label: "Landing Pages" },
  { value: "saas", label: "SaaS Platforms" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ProjectsClient() {
  const [filter, setFilter] = useState<(typeof filters)[number]["value"]>("all");
  const filtered = PROJECTS.filter((p) =>
    filter === "social" ? p.managedFacebook : filter === "all" || p.category === filter
  );

  return (
    <>
      <PageHero eyebrow="Work" lead="Our" accent="Projects" description="Explore the websites and platforms we’ve built and the social media pages we manage.">
        <LayoutGroup>
          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap justify-center gap-1 rounded-3xl border border-line bg-surface/70 p-1 backdrop-blur md:rounded-full"
          >
            {filters.map((f) => {
              const active = filter === f.value;
              return (
                <button
                  key={f.value}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.value)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm transition-colors duration-300",
                    active ? "text-bg" : "text-muted hover:text-fg"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-full bg-fg"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <motion.div layout className="grid gap-x-6 gap-y-14 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => {
                const href = p.caseStudy ? `/projects/${p.slug}` : p.url;
                const external = !p.caseStudy;
                return (
                  <motion.article
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
                    className="group"
                  >
                    <Link
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="block"
                      aria-label={p.caseStudy ? `${p.name} case study` : `${p.name} (opens in a new tab)`}
                    >
                      <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-bg-soft">
                        <Image
                          src={p.screenshots.desktop}
                          alt={`${p.name} website home page`}
                          fill
                          sizes="(min-width: 768px) 45vw, 90vw"
                          className="object-cover object-left-top transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        />
                        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/85 px-3 py-1 text-xs text-fg backdrop-blur">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          {p.status}
                        </span>
                        <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg/85 text-fg backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-accent group-hover:text-on-accent">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>

                    <div className="px-1">
                      <p className="eyebrow mb-3 text-accent-text">
                        {CATEGORY_LABEL[p.category]}{p.managedFacebook && " · Social Media Management"} · {p.industry}
                      </p>
                      <h2 className="mb-3 text-2xl font-medium tracking-[-0.025em] text-fg md:text-3xl">
                        <Link
                          href={href}
                          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="link-underline"
                        >
                          {p.name}
                        </Link>
                      </h2>
                      <p className="max-w-lg leading-relaxed text-muted">{p.summary}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {p.tech.map((t) => (
                          <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                            {t}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium">
                        {p.caseStudy && (
                          <Link href={`/projects/${p.slug}`} className="group/l inline-flex items-center gap-1.5 text-accent-text">
                            Read case study
                            <ArrowRight className="h-4 w-4 transition-transform group-hover/l:translate-x-1" />
                          </Link>
                        )}
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-fg hover:text-accent-text"
                        >
                          Visit Website
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                        {p.managedFacebook && (
                          <a href={p.managedFacebook} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-fg hover:text-accent-text">
                            View Facebook Page <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTASection
        lead="Ready to"
        accent="Work Together"
        trail="?"
        description="Free consultation - we'll show you exactly how to get more customers online."
        primary={{ label: "Start Project", href: "/contact" }}
      />
    </>
  );
}
