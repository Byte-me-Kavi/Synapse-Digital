"use client";

import {
  CreditCard,
  FileText,
  Globe,
  Settings,
  Smartphone,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/ui/CTASection";
import EmblemWatermark from "@/components/ui/EmblemWatermark";
import { Reveal } from "@/components/motion/Reveal";
import { BentoCard, BentoGrid } from "@/components/bento/Bento";
import {
  BusinessVisual,
  EcommerceVisual,
  LandingVisual,
  PortfolioVisual,
  RedesignVisual,
  SeoVisual,
  UpdatesVisual,
} from "@/components/bento/visuals";

const websites = [
  {
    title: "Landing Page",
    description: "One focused page that turns ad and campaign visitors into leads.",
    features: ["Lead capture forms", "Conversion-focused layout", "Fast loading", "A/B testing ready"],
    visual: <LandingVisual />,
  },
  {
    title: "E-Commerce Website",
    description: "An online store with secure payments, so you can sell 24/7.",
    features: ["Product catalog", "Cart & secure checkout", "Payment gateway", "Order & stock tracking"],
    visual: <EcommerceVisual />,
  },
  {
    title: "Business Website",
    description: "A professional multi-page site that shows who you are and what you offer.",
    features: ["Company & service pages", "Contact forms", "Google Maps", "Professional design"],
    visual: <BusinessVisual />,
  },
  {
    title: "Portfolio Website",
    description: "A clean gallery to show off your work and win new clients.",
    features: ["Project galleries", "Case study pages", "Filterable grid", "Optimized images"],
    visual: <PortfolioVisual />,
  },
];

const included = [
  { icon: Smartphone, label: "Mobile-friendly design" },
  { icon: Settings, label: "Custom development" },
  { icon: CreditCard, label: "Payment gateways" },
  { icon: FileText, label: "Easy content editing" },
  { icon: Globe, label: "Domain & hosting" },
];

const care = [
  {
    title: "SEO Optimization",
    description: "Get found on Google when customers search for what you sell.",
    features: ["Keyword research", "On-page & technical SEO", "Analytics setup", "Performance monitoring"],
  },
  {
    title: "Website Updates",
    description: "We keep your site fresh, secure and working, so you don't have to.",
    features: ["Content updates & changes", "New page creation", "Security updates", "Bug fixes & maintenance"],
  },
  {
    title: "Website Redesign",
    description: "Turn an outdated site into a modern one, without losing your Google rankings.",
    features: ["Modern design", "Better mobile experience", "Content migration", "SEO preservation"],
  },
];

export default function ServicesClient() {
  return (
    <>
      <PageHero
        eyebrow="Web Solutions"
        lead="Websites That"
        accent="Bring Customers"
        description="From a single landing page to a full online store, built fast and made to convert."
      />

      {/* Website types */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            index="01"
            eyebrow="Websites"
            lead="Pick the Right"
            accent="Website"
            description="Every option is fully customized to your brand and goals."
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

          {/* Included with every site */}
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

      {/* SEO & care */}
      <section id="care" className="relative scroll-mt-24 overflow-hidden border-y border-line bg-bg-soft py-24 md:py-32">
        <EmblemWatermark className="-bottom-16 -left-28" size="h-[24rem]" />
        <div className="container-x relative">
          <SectionHeading
            index="02"
            eyebrow="Care"
            lead="SEO &"
            accent="Website Care"
            description="Keep your site found, fresh and fast after launch."
            className="mb-14 md:mb-16"
          />
          <BentoGrid count={care.length}>
            {care.map(({ title, description, features }, i) => (
              <BentoCard
                key={title}
                index={i}
                count={care.length}
                title={title}
                description={description}
                features={features}
                visual={i === 0 ? <SeoVisual /> : i === 1 ? <UpdatesVisual items={features} /> : <RedesignVisual />}
              />
            ))}
          </BentoGrid>
        </div>
      </section>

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
