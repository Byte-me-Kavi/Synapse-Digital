"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CreditCard,
  FileText,
  Gauge,
  Globe,
  Hammer,
  Palette,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/ui/CTASection";
import TechStackGrid from "@/components/TechStackGrid";
import { Reveal } from "@/components/motion/Reveal";
import { BentoCard, BentoGrid, VisualFrame } from "@/components/bento/Bento";
import { BusinessVisual, EcommerceVisual, LandingVisual, PortfolioVisual, RedesignVisual } from "@/components/bento/visuals";
import FeatureGrid from "@/components/services/FeatureGrid";
import ProcessSection from "@/components/services/ProcessSection";
import FAQSection, { type FAQ } from "@/components/services/FAQSection";
import RelatedServices from "@/components/services/RelatedServices";
import { CASE_STUDIES } from "@/lib/projects";

const websites = [
  {
    title: "Business Website",
    description: "A professional multi-page site that shows who you are, what you offer and how to reach you.",
    features: ["Company & service pages", "Contact forms", "Google Maps", "Professional design"],
    visual: <BusinessVisual />,
  },
  {
    title: "E-Commerce Website",
    description: "An online store with secure payments, so you can sell 24/7.",
    features: ["Product catalog", "Cart & secure checkout", "Payment gateway", "Order & stock tracking"],
    visual: <EcommerceVisual />,
  },
  {
    title: "Landing Page",
    description: "One focused page that turns ad and campaign visitors into leads.",
    features: ["Lead capture forms", "Conversion-focused layout", "Fast loading", "A/B testing ready"],
    visual: <LandingVisual />,
  },
  {
    title: "Portfolio Website",
    description: "A clean gallery to show off your work and win new clients.",
    features: ["Project galleries", "Case study pages", "Filterable grid", "Optimized images"],
    visual: <PortfolioVisual />,
  },
];

const included = [
  { icon: Smartphone, label: "Responsive, mobile-first design" },
  { icon: Search, label: "SEO-ready structure" },
  { icon: CreditCard, label: "Payment gateways" },
  { icon: FileText, label: "Easy content editing" },
  { icon: Globe, label: "Domain & hosting" },
];

const webApps = [
  "Customer and member portals",
  "Booking and appointment systems",
  "Dashboards and internal tools",
  "Integrations with your existing software",
];

const nextjs = [
  {
    icon: Gauge,
    title: "Fast by default",
    description:
      "Pages are pre-built and served from a global CDN, with images optimized automatically, so visitors aren't kept waiting.",
  },
  {
    icon: Search,
    title: "Built for Google",
    description:
      "Content is in the HTML search engines read, with clean URLs, metadata and structured data, which gives your SEO a strong base.",
  },
  {
    icon: ShieldCheck,
    title: "Secure and scalable",
    description:
      "No plugin sprawl to patch, and modern hosting that handles traffic spikes, from a single page to a full web application.",
  },
];

const steps = [
  { icon: Search, title: "Discover", text: "We learn about your business, customers and goals, then agree the scope and a clear quote." },
  { icon: Palette, title: "Design", text: "You see and approve the design before we build anything." },
  { icon: Hammer, title: "Build", text: "We build it fast and mobile-friendly, with weekly progress updates." },
  { icon: Rocket, title: "Launch & support", text: "We test, launch, set up Search Console and train you to manage your site." },
];

const faqs: FAQ[] = [
  {
    q: "How long does it take to build a website?",
    a: "It depends on the scope. Simple business websites usually take 2-4 weeks, e-commerce stores 4-6 weeks and custom web applications 6-12 weeks. You get an exact timeline in your quote.",
  },
  {
    q: "How much does a website cost?",
    a: "Every project is different, so we give you a custom quote based on what you need, usually within 24-48 hours. Unless your quote says otherwise, you pay a 20% deposit to start and the remaining 80% on completion.",
  },
  {
    q: "Will my website work on mobile phones?",
    a: "Yes. Every website we build is designed mobile-first and tested on phones, tablets and desktops.",
  },
  {
    q: "Can I update the website myself?",
    a: "Yes. We set up easy content editing for the parts you'll change, and train you on how to manage your site when we launch.",
  },
  {
    q: "Do you build websites for businesses outside Sri Lanka?",
    a: "Yes. We're based in Colombo and work with clients remotely by email, WhatsApp and video calls, so we can build for businesses anywhere.",
  },
  {
    q: "What happens after the website goes live?",
    a: "Every project includes a support period. After that, you can choose a website maintenance plan for updates, security, backups and fixes.",
  },
];

export default function WebDevClient() {
  return (
    <>
      <PageHero
        eyebrow="Web Design & Development"
        lead="Web Design & Development"
        accent="in Sri Lanka"
        description="Business websites, online stores and custom web applications from our team in Colombo, built to be fast, mobile-friendly and ready for Google, for businesses in Sri Lanka and worldwide."
      />

      {/* Website types */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            index="01"
            eyebrow="Websites"
            lead="Websites We"
            accent="Build"
            description="Every website is designed around your business and fully customized to your brand."
            className="mb-14 md:mb-16"
          />
          <BentoGrid count={websites.length}>
            {websites.map(({ title, description, features, visual }, i) => (
              <BentoCard
                key={title}
                index={i}
                count={websites.length}
                title={title}
                description={description}
                features={features}
                visual={visual}
              />
            ))}
          </BentoGrid>

          <Reveal className="mt-6">
            <div className="flex flex-col gap-5 rounded-3xl border border-line bg-bg-soft p-6 md:flex-row md:items-center md:gap-10 md:p-8">
              <p className="eyebrow shrink-0 text-accent-text">Every website includes</p>
              <ul className="flex flex-wrap gap-x-8 gap-y-4">
                {included.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2.5 text-[0.95rem] text-fg">
                    <Icon className="h-4 w-4 text-accent-text" strokeWidth={1.75} />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Custom web applications */}
      <section className="border-y border-line bg-bg-soft py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading index="02" eyebrow="Web apps" lead="Custom Web" accent="Applications" />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                When an off-the-shelf tool doesn&apos;t fit, we build software around the way your business works,
                from customer portals to internal dashboards.
              </p>
              <ul className="mt-8 space-y-3">
                {webApps.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-fg">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                    </span>
                    {w}
                  </li>
                ))}
              </ul>
              <Link
                href="/projects"
                className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text"
              >
                See Navlens, the analytics platform we built
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <Reveal y={30}>
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface shadow-[var(--shadow-card)]">
              <Image
                src="/projects/navlens-desktop.jpg"
                alt="Navlens Analytics, a web application built by Synapse Digital"
                width={1440}
                height={700}
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="h-auto w-full"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <FeatureGrid
        index="03"
        eyebrow="Next.js"
        lead="Why We Build With"
        accent="Next.js"
        description="Next.js is the modern web framework used by companies of every size. It gives your website a fast, search-friendly foundation."
        items={nextjs}
      />

      <TechStackGrid index="04" />

      {/* Redesign */}
      <section id="redesign" className="scroll-mt-24 border-y border-line bg-bg-soft py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading index="05" eyebrow="Redesign" lead="Website" accent="Redesign" />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Turn an outdated website into a modern, fast one, without losing the Google rankings you&apos;ve
                already earned.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Modern design", "Better mobile experience", "Content migration", "SEO preservation & redirects"].map(
                  (r) => (
                    <li key={r} className="flex items-start gap-3 text-fg">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-accent-text" strokeWidth={2.25} />
                      {r}
                    </li>
                  )
                )}
              </ul>
            </Reveal>
          </div>
          <Reveal y={30}>
            <VisualFrame className="h-72 md:h-80">
              <RedesignVisual />
            </VisualFrame>
          </Reveal>
        </div>
      </section>

      <ProcessSection index="06" lead="How We" accent="Work" steps={steps} />

      {/* Recent work */}
      <section className="border-t border-line py-24">
        <div className="container-x">
          <SectionHeading index="07" eyebrow="Work" lead="Recent" accent="Websites" className="mb-12" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CASE_STUDIES.map((c) => (
              <Link key={c.slug} href={`/projects/${c.slug}`} className="group block">
                <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-bg-soft">
                  <Image
                    src={c.screenshots.desktop}
                    alt={`${c.name} website`}
                    fill
                    sizes="(min-width: 768px) 30vw, 90vw"
                    className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="eyebrow mb-1.5 text-accent-text">{c.industry}</p>
                <h3 className="flex items-center gap-2 text-lg font-medium text-fg">
                  {c.name}
                  <ArrowUpRight className="h-4 w-4 text-subtle transition-colors group-hover:text-accent-text" />
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQSection index="08" faqs={faqs} />

      <RelatedServices current="web" />

      <CTASection
        lead="Ready for a Website That"
        accent="Works"
        trail="?"
        description="Get a free consultation and a custom quote for your project."
        primary={{ label: "Get Custom Quote", href: "/contact" }}
        secondary={{ label: "View Our Work", href: "/projects" }}
      />
    </>
  );
}

