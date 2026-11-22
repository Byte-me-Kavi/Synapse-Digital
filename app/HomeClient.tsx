"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import Button from "@/components/Button";
import ClientMarquee from "@/components/ClientMarquee";
import ServicesMorph, { type MorphService } from "@/components/home/ServicesMorph";
import TechStackGrid from "@/components/TechStackGrid";
import TextRotator from "@/components/TextRotator";
import Aurora from "@/components/ui/Aurora";
import CTASection from "@/components/ui/CTASection";
import { EASE_OUT_EXPO, Magnetic, RevealText } from "@/components/motion/Reveal";
import { getIntroDelay } from "@/components/IntroOverlay";
import Slogan from "@/components/Slogan";

// WebGL scene: client-only and split out of the initial bundle
const NeuralLogo = dynamic(() => import("@/components/hero/NeuralLogo"), { ssr: false });

const services: MorphService[] = [
  {
    id: "website-development",
    title: "Website Development",
    description: "Fast, mobile-friendly websites that turn visitors into customers.",
    included: ["Landing pages, business sites & online stores", "Built for speed, mobile and Google", "Ready in 4-6 weeks"],
    href: "/services",
    cta: "See website options",
  },
  {
    id: "social-media-management",
    title: "Social Media Management",
    description: "We create, post and advertise your content so you grow followers and sales.",
    included: ["Posts, reels & videos", "Paid ads on Meta, Google & TikTok", "Monthly growth reports"],
    href: "/social-media-management",
  },
  {
    id: "seo-traffic-growth",
    title: "SEO & Traffic Growth",
    description: "Show up on Google when customers search for what you sell.",
    included: ["Keyword research", "On-page & technical SEO", "Analytics & Search Console setup"],
    href: "/services#care",
  },
  {
    id: "ai-solutions",
    title: "AI Solutions",
    description: "Chatbots that answer your customers 24/7 and automations that save your team hours.",
    included: ["AI chatbot for your website", "Workflow automation between your tools", "Trained on your business"],
    href: "/ai-solutions",
  },
  {
    id: "network-infrastructure",
    title: "Network Infrastructure",
    description: "Fast, secure Wi-Fi and networks for offices, shops and venues.",
    included: ["Site survey & access point setup", "Cabling, routers & firewalls", "Separate staff & guest Wi-Fi"],
    href: "/contact",
    cta: "Get a Quote",
  },
];

export default function HomeClient() {
  return (
    <>
      <Hero />
      <ClientMarquee />

      {/* ── What we do: neurons morph into each service ── */}
      <ServicesMorph services={services} index="01" />

      <TechStackGrid index="02" />


      <CTASection
        lead="Ready to Get More"
        accent="Customers"
        trail="?"
        description="Free consultation - we'll show you exactly how to grow your business online."
        primary={{ label: "Start Your Project", href: "/contact" }}
        secondary={{ label: "Schedule a Call", href: "/contact" }}
      />
    </>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [d] = useState(getIntroDelay);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const [interacted, setInteracted] = useState(false);

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <div aria-hidden className="bg-grid absolute inset-0" />
      <Aurora />
      <div className="container-x relative grid flex-1 items-center gap-4 pb-10 pt-28 md:pt-32 lg:grid-cols-[1fr_1.05fr] lg:gap-6 lg:pb-14">
        {/* Copy — left aligned */}
        <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: d, ease: EASE_OUT_EXPO }}
            className="mb-6 font-mono text-sm tracking-[0.08em] text-muted md:text-base"
          >
            <Slogan />
          </motion.p>
          <h1 className="text-[clamp(3.5rem,13vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.055em] text-fg lg:text-[clamp(5rem,7.4vw,8.5rem)]">
            <RevealText text="Synapse" immediate delay={d + 0.05} />
            <br />
            <RevealText text="Digital" immediate delay={d + 0.15} />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: d + 0.5, ease: EASE_OUT_EXPO }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl lg:mt-10 lg:text-2xl lg:leading-snug"
          >
            <TextRotator
              startDelay={(d + 1.2) * 1000}
              texts={[
                "We Build Websites, Run Your Social Media & Drive Traffic Through SEO",
                "Get More Customers Online - Fast Results",
                "Professional Web Design + Marketing That Actually Works",
              ]}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: d + 0.65, ease: EASE_OUT_EXPO }}
            className="mt-10 flex flex-col items-start gap-3 sm:flex-row lg:mt-12"
          >
            <Magnetic>
              <Button href="/contact" size="lg" arrow>
                Start Your Project
              </Button>
            </Magnetic>
            <Button href="/projects" size="lg" variant="secondary">
              View Our Work
            </Button>
          </motion.div>
        </motion.div>

        {/* Neural emblem — the logo rebuilt from connected dots */}
        <motion.div
          style={{ opacity: contentOpacity }}
          className="relative -mx-5 h-[320px] sm:mx-0 sm:h-[420px] lg:-mr-8 lg:h-[min(640px,72vh)]"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-[15%] rounded-full opacity-25 blur-[90px] dark:opacity-35"
            style={{ background: "radial-gradient(closest-side, #FF3489, #FF7DB4 70%, transparent)" }}
          />
          <NeuralLogo startDelay={d + 0.15} onFirstInteraction={() => setInteracted(true)} />
          <div
            aria-hidden
            className={`pointer-events-none absolute bottom-3 right-6 hidden items-center gap-2 transition-opacity duration-700 md:flex ${
              interacted ? "opacity-0" : "opacity-100"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient animate-pulse-dot" />
            <span className="eyebrow">Hover to interact</span>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
