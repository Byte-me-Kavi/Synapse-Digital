"use client";

import { BarChart3, Check, FileSearch, KeyRound, LineChart, MapPin, PenLine, Search, Settings2, Wrench } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/ui/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { VisualFrame } from "@/components/bento/Bento";
import { SeoVisual } from "@/components/bento/visuals";
import FeatureGrid from "@/components/services/FeatureGrid";
import ProcessSection from "@/components/services/ProcessSection";
import FAQSection, { type FAQ } from "@/components/services/FAQSection";
import RelatedServices from "@/components/services/RelatedServices";

const services = [
  {
    icon: KeyRound,
    title: "Keyword Research",
    description: "We find the exact searches your customers make, and which ones you can realistically win.",
  },
  {
    icon: PenLine,
    title: "On-Page SEO",
    description: "Titles, descriptions, headings, content and internal links on each page, matched to what people search for.",
  },
  {
    icon: Settings2,
    title: "Technical SEO",
    description: "Make sure Google can crawl and index your site: speed, mobile, sitemaps, canonical URLs and structured data.",
  },
  {
    icon: MapPin,
    title: "Local SEO",
    description: "Show up for searches near you, with a well-set-up Google Business Profile and consistent business details.",
  },
  {
    icon: FileSearch,
    title: "Website SEO Audits",
    description: "A clear report on what's holding your site back, ordered by impact, with exactly what to fix.",
  },
  {
    icon: LineChart,
    title: "SEO Content Strategy",
    description: "A plan for the pages and articles that answer your customers' questions and attract the right visitors.",
  },
];

const monthly = [
  "Keyword ranking tracking",
  "Google Search Console & Analytics monitoring",
  "Technical fixes as issues appear",
  "On-page improvements to new and existing pages",
  "Content recommendations",
  "A clear monthly report",
];

const steps = [
  { icon: FileSearch, title: "Audit", text: "We check your site's technical health, content and current Google visibility." },
  { icon: Search, title: "Research", text: "We find the keywords that matter for your business and map them to pages." },
  { icon: Wrench, title: "Optimize", text: "We fix technical issues and improve your pages, content and local listings." },
  { icon: BarChart3, title: "Measure", text: "We track rankings, traffic and enquiries, report monthly and keep improving." },
];

const faqs: FAQ[] = [
  {
    q: "How long does SEO take to work?",
    a: "SEO is a long-term investment. Some fixes can show results within weeks, but meaningful growth in rankings and traffic usually builds over several months.",
  },
  {
    q: "Can you guarantee a #1 ranking on Google?",
    a: "No, and nobody honestly can. Google decides rankings, and it warns against anyone who guarantees them. What we can do is fix the issues holding your site back and keep improving it, which is what moves rankings over time.",
  },
  {
    q: "What is local SEO?",
    a: "Local SEO helps you appear when people search for businesses near them, for example in Google Maps. It covers your Google Business Profile, consistent business details across the web, and location-relevant content.",
  },
  {
    q: "Do I need SEO if I'm building a new website?",
    a: "Yes. It's much easier to build SEO into a new website from the start than to fix it later. Every website we build includes an SEO-ready structure.",
  },
  {
    q: "How much do SEO services cost?",
    a: "It depends on your website and goals, from a one-off audit to ongoing monthly SEO. Tell us about your business and we'll send a custom quote.",
  },
];

export default function SeoClient() {
  return (
    <>
      <PageHero
        eyebrow="SEO Services"
        lead="SEO Services"
        accent="in Sri Lanka"
        description="Get found on Google by the customers already searching for what you sell. Technical, on-page and local SEO from a Colombo team, with clear monthly reporting."
      />

      <FeatureGrid
        index="01"
        eyebrow="Services"
        lead="What Our SEO"
        accent="Covers"
        description="Everything that helps search engines understand your website, and helps customers find it."
        items={services}
      />

      <section className="border-y border-line bg-bg-soft py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading index="02" eyebrow="Monthly" lead="Monthly" accent="SEO Services" />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                SEO keeps working when it&apos;s maintained. With a monthly plan, we keep improving your site and show
                you exactly what changed.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {monthly.map((m) => (
                  <li key={m} className="flex items-start gap-3 text-fg">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent-text" strokeWidth={2.25} />
                    {m}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal y={30}>
            <VisualFrame className="h-72 md:h-80">
              <SeoVisual />
            </VisualFrame>
          </Reveal>
        </div>
      </section>

      <ProcessSection index="03" lead="How We" accent="Work" steps={steps} />

      <FAQSection index="04" faqs={faqs} />

      <RelatedServices current="seo" />

      <CTASection
        lead="Ready to Get"
        accent="Found on Google"
        trail="?"
        description="Get a free consultation and we'll show you what's holding your website back."
        primary={{ label: "Get a Free Consultation", href: "/contact" }}
        secondary={{ label: "Website Development", href: "/website-development-sri-lanka" }}
      />
    </>
  );
}
