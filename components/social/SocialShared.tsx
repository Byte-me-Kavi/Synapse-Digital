"use client";

import { SiFacebook, SiInstagram, SiTiktok, SiYoutube } from "react-icons/si";
import Image from "next/image";
import Link from "next/link";
import { CASE_STUDIES } from "@/lib/projects";
import AnimatedCounter from "@/components/AnimatedCounter";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

const platforms = [
  { name: "TikTok", icon: SiTiktok, statsValue: 1, statsSuffix: "B+ users" },
  { name: "Instagram", icon: SiInstagram, statsValue: 2, statsSuffix: "B+ users" },
  { name: "Facebook", icon: SiFacebook, statsValue: 3, statsSuffix: "B+ users" },
  { name: "YouTube", icon: SiYoutube, statsValue: 2.5, statsSuffix: "B+ users" },
];

export function PlatformStrip() {
  return (
    <div className="grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
      {platforms.map(({ name, icon: Icon, statsValue, statsSuffix }) => (
        <div key={name} className="group bg-bg p-5 transition-colors duration-500 hover:bg-surface">
          <Icon className="mb-6 h-5 w-5 text-muted transition-colors duration-500 group-hover:text-fg" />
          <div className="text-sm font-medium text-fg">{name}</div>
          <AnimatedCounter
            end={statsValue}
            suffix={statsSuffix}
            decimals={statsValue % 1 !== 0 ? 1 : 0}
            className="text-xs text-muted"
          />
        </div>
      ))}
    </div>
  );
}

type CaseStudy = {
  brand: string;
  platform: string;
  resultValue: number;
  resultPrefix: string;
  resultSuffix: string;
  resultLabel: string;
  metricValue?: number;
  metricSuffix?: string;
  metricLabel?: string;
  metric?: string;
};

const caseStudies: CaseStudy[] = [
  {
    brand: "Fashion Retailer",
    platform: "Instagram",
    resultValue: 450,
    resultPrefix: "+",
    resultSuffix: "%",
    resultLabel: "Engagement",
    metricValue: 6,
    metricSuffix: "M",
    metricLabel: "impressions in 30 days",
  },
  {
    brand: "Tech Startup",
    platform: "TikTok",
    resultValue: 2.3,
    resultPrefix: "+",
    resultSuffix: "M",
    resultLabel: "Views",
    metric: "Viral campaign reach",
  },
  {
    brand: "Food Brand",
    platform: "YouTube",
    resultValue: 180,
    resultPrefix: "+",
    resultSuffix: "K",
    resultLabel: "Subscribers",
    metric: "Content series success",
  },
];

export function CaseStudies({ index, className }: { index: string; className?: string }) {
  return (
    <section className={className ?? "py-24 md:py-32"}>
      <div className="container-x">
        <SectionHeading index={index} eyebrow="Results" lead="Success" accent="Stories" className="mb-14 md:mb-16" />
        {CASE_STUDIES.map((project) => project.managedFacebook && (
          <article key={project.slug} className="mb-4 flex flex-col gap-6 rounded-3xl border border-line bg-surface p-7 md:flex-row md:items-center md:p-9">
            {project.logo && (
              <Image src={project.logo.src} alt="" width={84} height={84} className="rounded-2xl bg-white p-3" />
            )}
            <div className="flex-1">
              <p className="eyebrow mb-2 text-accent-text">Social media management</p>
              <h3 className="text-2xl font-medium tracking-tight text-fg">{project.name}</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted">{project.summary}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 md:flex-col">
              <a href={project.managedFacebook} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg">
                <SiFacebook aria-hidden /> View Facebook Page
              </a>
              <Link href={`/projects/${project.slug}`} className="link-underline text-sm font-medium text-accent-text">
                Read case study
              </Link>
            </div>
          </article>
        ))}
        <Stagger className="grid gap-4 md:grid-cols-3">
          {caseStudies.map((s) => (
            <StaggerItem key={s.brand} className="h-full">
              <SpotlightCard className="flex h-full flex-col p-8">
                <div className="mb-12 flex items-center justify-between">
                  <span className="eyebrow">{s.platform}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient" />
                </div>
                <AnimatedCounter
                  end={s.resultValue}
                  prefix={s.resultPrefix}
                  suffix={s.resultSuffix}
                  decimals={s.resultValue % 1 !== 0 ? 1 : 0}
                  className="text-gradient block text-6xl font-medium tracking-[-0.045em] md:text-7xl"
                />
                <div className="mt-2 text-lg text-muted">{s.resultLabel}</div>
                <div className="mt-auto border-t border-line pt-6">
                  <h3 className="text-lg font-medium tracking-[-0.015em] text-fg">{s.brand}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {s.metricValue !== undefined ? (
                      <>
                        <AnimatedCounter end={s.metricValue} suffix={s.metricSuffix} className="font-medium text-fg" />{" "}
                        {s.metricLabel}
                      </>
                    ) : (
                      s.metric
                    )}
                  </p>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
