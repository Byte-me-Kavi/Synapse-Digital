"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Button from "@/components/Button";
import Aurora from "@/components/ui/Aurora";
import CTASection from "@/components/ui/CTASection";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { EASE_OUT_EXPO, Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { getIntroDelay } from "@/components/IntroOverlay";
import { CASE_STUDIES, CATEGORY_LABEL, getProject } from "@/lib/projects";

export default function CaseStudyView({ slug }: { slug: string }) {
  const p = getProject(slug)!;
  const [d] = useState(getIntroDelay);
  const others = CASE_STUDIES.filter((c) => c.slug !== p.slug);
  const facts = [
    { label: "Client", value: p.client },
    { label: "Industry", value: p.industry },
    { label: "Location", value: p.location },
    { label: "Type", value: p.managedFacebook ? "Website & social media management" : CATEGORY_LABEL[p.category] },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <Aurora intensity="sm" />
        <div className="container-x relative pb-14 pt-32 md:pt-40">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-1.5 text-sm text-muted">
              <li>
                <Link href="/projects" className="link-underline hover:text-fg">
                  Projects
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-fg">
                {p.name}
              </li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow mb-5 text-accent-text">Case Study · {CATEGORY_LABEL[p.category]}{p.managedFacebook && " & Social Media"}</p>
              <motion.h1
                initial={{ y: 14 }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: d, ease: EASE_OUT_EXPO }}
                className="text-[2.75rem] font-medium leading-[1.02] tracking-[-0.04em] text-fg sm:text-6xl lg:text-7xl"
              >
                {p.name}
              </motion.h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{p.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={p.url} size="lg" arrow>
                  Visit Live Site
                </Button>
                {p.managedFacebook && (
                  <Button href={p.managedFacebook} size="lg" variant="secondary" arrow>
                    View Facebook Page
                  </Button>
                )}
                <Button href="/contact" size="lg" variant="secondary">
                  Start a Similar Project
                </Button>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {facts.map((f) => (
                <div key={f.label} className="bg-bg p-5">
                  <dt className="eyebrow mb-2">{f.label}</dt>
                  <dd className="text-[0.95rem] text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Showcase: desktop + mobile screenshots */}
      <section className="pb-8">
        <div className="container-x">
          <motion.div
            initial={{ y: 24 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: d + 0.2, ease: EASE_OUT_EXPO }}
            className="relative"
          >
            <figure className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_40px_80px_-40px_rgb(255_52_137/0.35)] md:rounded-3xl">
              <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-2.5 w-2.5 rounded-full bg-fg/15" />
                ))}
                <span className="ml-3 truncate rounded-full bg-bg-soft px-3 py-1 font-mono text-[11px] text-muted">
                  {p.url.replace(/^https?:\/\//, "")}
                </span>
              </div>
              <Image
                src={p.screenshots.desktop}
                alt={`${p.name} website home page on desktop`}
                width={1440}
                height={840}
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="h-auto w-full"
              />
            </figure>
            {p.screenshots.mobile && (
              <figure className="absolute -bottom-10 right-4 hidden w-[19%] overflow-hidden rounded-[1.6rem] border-[6px] border-fg/90 bg-surface shadow-2xl md:block lg:right-10">
                <Image
                  src={p.screenshots.mobile}
                  alt={`${p.name} website on a phone`}
                  width={390}
                  height={690}
                  sizes="240px"
                  className="h-auto w-full"
                />
              </figure>
            )}
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading index="01" eyebrow="Overview" lead="The" accent="Project" />
          <div className="space-y-5 text-lg leading-relaxed text-muted md:text-xl">
            {p.overview?.map((para) => (
              <Reveal key={para.slice(0, 24)}>
                <p>{para}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Goals */}
      {p.goals && (
        <section className="border-y border-line bg-bg-soft py-24 md:py-28">
          <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading index="02" eyebrow="Goals" lead="What the Site" accent="Needed to Do" />
            <Stagger className="border-t border-line">
              {p.goals.map((g, i) => (
                <StaggerItem key={g}>
                  <div className="flex gap-5 border-b border-line py-6">
                    <span className="eyebrow w-6 pt-1 text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-lg leading-relaxed text-fg">{g}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* What we built */}
      {p.features && (
        <section className="py-24 md:py-28">
          <div className="container-x">
            <SectionHeading index="03" eyebrow="Solution" lead="What We" accent="Built" className="mb-14" />
            <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {p.features.map((f) => (
                <StaggerItem key={f.title} className="h-full">
                  <SpotlightCard className="h-full p-7">
                    <span className="mb-6 inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                      <Check className="h-4 w-4" strokeWidth={2.25} />
                    </span>
                    <h3 className="mb-2 text-xl font-medium tracking-[-0.02em] text-fg">{f.title}</h3>
                    <p className="leading-relaxed text-muted">{f.description}</p>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* Tech + pages */}
      <section className="border-y border-line bg-bg-soft py-20">
        <div className="container-x grid gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="eyebrow mb-5">Technology</h2>
            <ul className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li key={t} className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-fg">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          {p.pages && (
            <Reveal delay={0.1}>
              <h2 className="eyebrow mb-5">Pages</h2>
              <ul className="flex flex-wrap gap-2">
                {p.pages.map((pg) => (
                  <li key={pg} className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted">
                    {pg}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>

      {/* Results / testimonial: only when confirmed by the client */}
      {(p.results?.length || p.testimonial) && (
        <section className="py-24">
          <div className="container-x grid gap-12 lg:grid-cols-2">
            {p.results?.length ? (
              <div>
                <SectionHeading eyebrow="Results" lead="The" accent="Outcome" className="mb-8" />
                <ul className="space-y-3">
                  {p.results.map((r) => (
                    <li key={r} className="flex gap-3 text-lg text-fg">
                      <Check className="mt-1 h-5 w-5 shrink-0 text-accent-text" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {p.testimonial && (
              <figure className="rounded-3xl border border-line bg-surface p-8">
                <blockquote className="text-xl leading-relaxed text-fg">&ldquo;{p.testimonial.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 text-sm text-muted">
                  {p.testimonial.author}
                  {p.testimonial.role ? `, ${p.testimonial.role}` : ""}
                </figcaption>
              </figure>
            )}
          </div>
        </section>
      )}

      {/* Related services */}
      {p.services && (
        <section className="py-16">
          <div className="container-x flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-lg text-fg">Services used in this project</p>
            <ul className="flex flex-wrap gap-2">
              {p.services.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-fg transition-colors hover:border-transparent hover:bg-accent hover:text-on-accent"
                  >
                    {s.label}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* More case studies */}
      <section className="border-t border-line py-24">
        <div className="container-x">
          <SectionHeading eyebrow="More work" lead="Other" accent="Case Studies" className="mb-12" />
            <div className="grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/projects/${o.slug}`} className="group block">
                <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-bg-soft">
                  <Image
                    src={o.screenshots.desktop}
                    alt={`${o.name} website`}
                    fill
                    sizes="(min-width: 768px) 45vw, 90vw"
                    className="object-cover object-left-top transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg/80 text-fg backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:bg-accent group-hover:text-on-accent">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="eyebrow mb-2 text-accent-text">{o.industry}</p>
                <h3 className="text-2xl font-medium tracking-[-0.025em] text-fg">
                  <span className="link-underline">{o.name}</span>
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        lead="Ready to Build"
        accent="Something Similar"
        trail="?"
        description="Tell us about your business and we'll show you what a website like this could do for you."
        primary={{ label: "Start Your Project", href: "/contact" }}
        secondary={{ label: "All Projects", href: "/projects" }}
      />
    </>
  );
}
