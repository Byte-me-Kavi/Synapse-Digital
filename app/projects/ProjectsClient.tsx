"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, BarChart3 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/ui/CTASection";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "Ceylon Air Duct",
    category: "landing",
    description:
      "Professional landing page for air duct cleaning services in Sri Lanka. Clean design with service showcase and contact integration.",
    status: "Delivered",
    tech: ["Next.js", "Responsive Design", "Contact Forms", "SEO"],
    link: "https://ceylonairduct.com",
    logo: { src: "/companies/air-duct.png", w: 616, h: 405 },
  },
  {
    title: "Mindspex Academic",
    category: "web",
    description:
      "Complete academic platform for educational services. Modern interface with course listings, student portal, and administrative features.",
    status: "Completed",
    tech: ["Next.js", "Dashboard", "Authentication", "Database"],
    link: "https://www.lotusmindspexacademy.edu.lk",
    logo: { src: "/companies/mindspex.webp", w: 486, h: 270 },
  },
  {
    title: "Kandy Fire Safety",
    category: "web",
    description:
      "Professional website for fire safety equipment and services. Comprehensive product catalog with inquiry system.",
    status: "Completed",
    tech: ["Next.js", "Product Catalog", "Contact System", "Responsive"],
    link: "https://new-kandy-fire.vercel.app",
    logo: { src: "/companies/new-kandy-fire.png", w: 1406, h: 399 },
  },
  {
    title: "Navlens Analytics",
    category: "saas",
    description:
      "Our proprietary user behavior analytics platform. Session recording, heatmaps, user tracking, and comprehensive analytics dashboard.",
    status: "Live Platform",
    tech: ["React", "Node.js", "PostgreSQL", "Real-time Analytics", "Session Recording"],
    link: "https://navlens-rho.vercel.app",
    logo: null,
  },
];

const filters = [
  { value: "all", label: "All Projects" },
  { value: "web", label: "Websites" },
  { value: "landing", label: "Landing Pages" },
  { value: "saas", label: "SaaS Platforms" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ProjectsClient() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Work"
        lead="Our"
        accent="Projects"
        description="Explore our completed projects and live platforms"
      >
        <LayoutGroup>
          <div role="tablist" aria-label="Filter projects" className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-surface/70 p-1 backdrop-blur">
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
          <motion.div layout className="grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.article
                  key={p.title}
                  layout
                  initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                  transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
                  className="group"
                >
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="block">
                    {/* Visual */}
                    <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-bg-soft">
                      <div aria-hidden className="bg-grid absolute inset-0 opacity-80" />
                      <div
                        aria-hidden
                        className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                        style={{
                          background:
                            "radial-gradient(60% 60% at 50% 100%, rgba(255,52,137,0.18), transparent 70%), radial-gradient(40% 40% at 90% 0%, rgba(255,125,180,0.14), transparent 70%)",
                        }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center p-12 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                        {p.logo ? (
                          <Image
                            src={p.logo.src}
                            alt={`${p.title} logo`}
                            width={p.logo.w}
                            height={p.logo.h}
                            sizes="(min-width: 768px) 40vw, 80vw"
                            className="h-auto max-h-28 w-auto max-w-[70%] object-contain drop-shadow-sm"
                          />
                        ) : (
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-paper shadow-[0_12px_32px_-8px_rgb(117_66_216/0.6)]">
                              <BarChart3 className="h-6 w-6" />
                            </span>
                            <span className="text-3xl font-medium tracking-[-0.03em] text-fg">
                              Nav<span className="serif-accent text-gradient">lens</span>
                            </span>
                          </div>
                        )}
                      </div>
                      <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg/80 text-fg backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-accent group-hover:text-on-accent">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/80 px-3 py-1 text-xs text-fg backdrop-blur">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {p.status}
                      </span>
                    </div>

                    {/* Meta */}
                    <div className="flex items-start justify-between gap-6 px-1">
                      <div>
                        <p className="eyebrow mb-3 text-accent-text">{p.category.toUpperCase()}</p>
                        <h3 className="mb-3 text-2xl font-medium tracking-[-0.025em] text-fg md:text-3xl">
                          <span className="link-underline">{p.title}</span>
                        </h3>
                        <p className="max-w-lg leading-relaxed text-muted">{p.description}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {p.tech.map((t) => (
                            <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                              {t}
                            </li>
                          ))}
                        </ul>
                        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg">
                          Visit Website
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </a>
                </motion.article>
              ))}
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
