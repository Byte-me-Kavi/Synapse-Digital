"use client";

import { Activity, Bug, CalendarCheck, Check, DatabaseBackup, FileSearch, Gauge, ClipboardCheck, RefreshCw, ShieldCheck } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/ui/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { VisualFrame } from "@/components/bento/Bento";
import { UpdatesVisual } from "@/components/bento/visuals";
import FeatureGrid from "@/components/services/FeatureGrid";
import ProcessSection from "@/components/services/ProcessSection";
import FAQSection, { type FAQ } from "@/components/services/FAQSection";
import RelatedServices from "@/components/services/RelatedServices";

const services = [
  {
    icon: RefreshCw,
    title: "Monthly Maintenance",
    description: "Content updates, new pages and small changes, handled for you every month.",
  },
  {
    icon: ShieldCheck,
    title: "Security Updates",
    description: "We keep your website's software and dependencies up to date to close security gaps.",
  },
  {
    icon: DatabaseBackup,
    title: "Website Backups",
    description: "Regular backups, so your website can be restored quickly if something goes wrong.",
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    description: "We keep your site fast as content grows, checking Core Web Vitals and fixing slowdowns.",
  },
  {
    icon: Bug,
    title: "Bug Fixing",
    description: "Something broken after a browser update or a change? We find it and fix it.",
  },
  {
    icon: Activity,
    title: "Website Monitoring",
    description: "We keep an eye on uptime and errors so problems are caught early.",
  },
];

const changelog = ["Security updates applied", "Backup completed", "Speed check passed", "Content updated"];

const steps = [
  { icon: FileSearch, title: "Review", text: "We check your website's current health, security and speed." },
  { icon: ClipboardCheck, title: "Plan", text: "We agree what's covered, how often, and how you'll send us changes." },
  { icon: CalendarCheck, title: "Maintain", text: "We handle updates, backups, fixes and changes every month." },
  { icon: Activity, title: "Report", text: "You get a short summary of what we did and anything that needs attention." },
];

const faqs: FAQ[] = [
  {
    q: "Why does my website need maintenance?",
    a: "Websites run on software that needs updates to stay secure and compatible with new browsers. Regular care keeps your site fast, safe and working, and prevents small issues from becoming expensive ones.",
  },
  {
    q: "What's included in a maintenance plan?",
    a: "Plans can cover security updates, backups, performance checks, bug fixes, monitoring and a set amount of content changes. We agree exactly what's included in your quote.",
  },
  {
    q: "Can I pay for one-off changes instead of a monthly plan?",
    a: "Yes. You can choose a monthly plan or pay hourly for one-off changes, whichever suits you.",
  },
  {
    q: "Do you maintain websites you didn't build?",
    a: "Get in touch with your website's details. We'll review it first and let you know what's involved.",
  },
  {
    q: "What happens if my website goes down?",
    a: "Contact us straight away by phone or WhatsApp. With a maintenance plan, we're already monitoring your site and will work to restore it from backups if needed.",
  },
];

export default function MaintenanceClient() {
  return (
    <>
      <PageHero
        eyebrow="Website Maintenance"
        lead="Website"
        accent="Maintenance Services"
        description="Security updates, backups, fixes and changes, handled every month, so your website stays fast, safe and working."
      />

      <FeatureGrid
        index="01"
        eyebrow="Services"
        lead="What We"
        accent="Take Care Of"
        description="Everything your website needs after launch, in one plan."
        items={services}
      />

      <section className="border-y border-line bg-bg-soft py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading index="02" eyebrow="Plans" lead="Monthly Plan or" accent="Pay as You Go" />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Choose a monthly plan for ongoing care, or pay hourly for one-off changes. Every project we build also
                includes a support period after launch.
              </p>
              <ul className="mt-8 space-y-3">
                {["Clear scope agreed upfront", "Changes sent by email or WhatsApp", "A summary of the work each month"].map(
                  (m) => (
                    <li key={m} className="flex items-start gap-3 text-fg">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-accent-text" strokeWidth={2.25} />
                      {m}
                    </li>
                  )
                )}
              </ul>
            </Reveal>
          </div>
          <Reveal y={30}>
            <VisualFrame className="h-72 md:h-80">
              <UpdatesVisual items={changelog} />
            </VisualFrame>
          </Reveal>
        </div>
      </section>

      <ProcessSection index="03" lead="How It" accent="Works" steps={steps} />

      <FAQSection index="04" faqs={faqs} />

      <RelatedServices current="maintenance" />

      <CTASection
        lead="Keep Your Website"
        accent="in Good Hands"
        trail="."
        description="Tell us about your website and we'll recommend the right level of care."
        primary={{ label: "Get a Maintenance Quote", href: "/contact" }}
        secondary={{ label: "Website Development", href: "/website-development-sri-lanka" }}
      />
    </>
  );
}
