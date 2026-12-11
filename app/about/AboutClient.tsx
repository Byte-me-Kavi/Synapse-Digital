"use client";

import LeaderNetwork from "@/components/about/LeaderNetwork";
import { LEADERS } from "@/lib/leaders";

import AnimatedCounter from "@/components/AnimatedCounter";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/ui/CTASection";
import EmblemWatermark from "@/components/ui/EmblemWatermark";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { BentoCard, BentoGrid } from "@/components/bento/Bento";
import { FastVisual, PricingVisual, ResultsVisual } from "@/components/bento/visuals";
import { ADDRESS, COMPANY_REG, LEGAL_NAME } from "@/lib/seo";

const values = [
  {
    title: "Results-Driven",
    description:
      "We don't just build - we track what works. Every decision is backed by data to get you more customers.",
  },
  {
    title: "Fast Delivery",
    description:
      "Most agencies take months. We deliver in 4-6 weeks. You start seeing results while competitors are still planning.",
  },
  {
    title: "Transparent Pricing",
    description:
      "No hidden fees, no surprise costs. You know exactly what you pay before we start. 20% upfront, 80% on delivery.",
  },
];

const stats = [
  { value: 30, suffix: "+", label: "Projects Completed" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 2, suffix: "K+", label: "Users Reached" },
  { value: 7, suffix: "+", label: "Years Experience" },
];

export default function AboutClient() {
  return (
    <>
      <PageHero
        eyebrow="About"
        lead="We Help Businesses"
        accent="Get More Customers"
        description="No fluff, no jargon. We build websites, run social media, and drive traffic through SEO. Simple."
      />

      {/* Stats */}
      <section className="py-16 md:py-20">
        <div className="container-x">
          <Stagger className="grid grid-cols-2 border-l border-t border-line md:grid-cols-4">
            {stats.map((s) => (
              <StaggerItem key={s.label} className="border-b border-r border-line px-6 py-10 md:px-8 md:py-12">
                <AnimatedCounter
                  end={s.value}
                  suffix={s.suffix}
                  className="block text-5xl font-medium tracking-[-0.04em] text-fg md:text-6xl"
                />
                <p className="mt-3 text-sm text-muted md:text-base">{s.label}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <SectionHeading
            index="01"
            eyebrow="Story"
            lead="Why We"
            accent="Started This"
            className="lg:sticky lg:top-32 lg:self-start"
          />
          <div>
            <Stagger className="space-y-8 text-xl leading-[1.6] text-muted md:text-2xl md:leading-[1.55]" stagger={0.12}>
              <StaggerItem>
                <p>
                  Most businesses don&apos;t need fancy designs or 50-page proposals. They need{" "}
                  <span className="text-fg">more customers</span>, clear pricing and fast delivery.
                </p>
              </StaggerItem>
              <StaggerItem>
                <p>
                  So that&apos;s what we do. We track every click, visitor and sale, and if something doesn&apos;t
                  work, we change it.
                </p>
              </StaggerItem>
            </Stagger>

            <Reveal delay={0.15} className="mt-14">
              <div className="rounded-3xl border border-line bg-surface p-7 shadow-(--shadow-card) md:p-9">
                <p className="eyebrow mb-4 text-accent-text">Our mission</p>
                <p className="text-2xl font-medium leading-snug tracking-[-0.02em] text-fg md:text-3xl">
                  Make professional digital marketing affordable for every business.
                </p>
                <p className="mt-4 text-muted">
                  For small businesses, startups and companies ready to grow.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden border-y border-line bg-bg-soft py-24 md:py-32">
        <EmblemWatermark className="-right-24 -top-12" size="h-[26rem]" />
        <div className="container-x relative">
          <SectionHeading
            index="02"
            eyebrow="Values"
            lead="What We"
            accent="Believe In"
            description="The principles that guide everything we do"
            className="mb-14 md:mb-16"
          />
          <BentoGrid count={values.length}>
            {values.map(({ title, description }, i) => (
              <BentoCard
                key={title}
                index={i}
                count={values.length}
                title={title}
                description={description}
                visual={[<ResultsVisual key="r" />, <FastVisual key="f" />, <PricingVisual key="p" />][i]}
              />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* Leaders */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            index="03"
            eyebrow="Team"
            lead="Meet Our"
            accent="Leaders"
            description="The people behind Synapse Digital (Pvt) Ltd."
            className="mb-16 md:mb-20"
            align="center"
          />
          <LeaderNetwork leaders={LEADERS} />
        </div>
      </section>

      {/* Company details: plain, verifiable facts (also read by search engines and AI assistants) */}
      <section className="border-t border-line py-20 md:py-24" aria-labelledby="company-details">
        <div className="container-x">
          <Reveal>
            <h2 id="company-details" className="text-3xl font-medium tracking-[-0.03em] text-fg md:text-4xl">
              Company details
            </h2>
            <p className="mt-4 max-w-[60ch] text-muted">
              {LEGAL_NAME} is a {COMPANY_REG.type.toLowerCase()} registered in Sri Lanka under the Companies Act
              No. 7 of 2007.
            </p>
            <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Registered name", LEGAL_NAME],
                ["Company number", COMPANY_REG.number],
                ["Incorporated", COMPANY_REG.incorporatedLabel],
                ["Registered office", `${ADDRESS.full}, Sri Lanka`],
              ].map(([term, value]) => (
                <div key={term} className="border-t border-line pt-4">
                  <dt className="text-sm text-subtle">{term}</dt>
                  <dd className="mt-1.5 text-lg font-medium text-fg">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <CTASection
        lead="Ready to"
        accent="Work Together"
        trail="?"
        description="Free consultation - we'll show you exactly how to get more customers online."
        primary={{ label: "Start Your Project", href: "/contact" }}
        secondary={{ label: "See Our Work", href: "/projects" }}
      />
    </>
  );
}
