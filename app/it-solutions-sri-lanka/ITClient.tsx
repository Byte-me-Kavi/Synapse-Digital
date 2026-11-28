"use client";

import Link from "next/link";
import { Cable, ClipboardCheck, Network, Radar, Rocket, Router, ShieldCheck, Users, Wifi, Wrench } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/ui/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import FeatureGrid from "@/components/services/FeatureGrid";
import ProcessSection from "@/components/services/ProcessSection";
import FAQSection, { type FAQ } from "@/components/services/FAQSection";
import RelatedServices from "@/components/services/RelatedServices";
import { servicePath } from "@/lib/services";

const network = [
  {
    icon: Radar,
    title: "Site Survey",
    description: "We walk the space and plan where access points go, so the Wi-Fi reaches every desk, room and counter.",
  },
  {
    icon: Wifi,
    title: "Business Wi-Fi Installation",
    description: "Access points set up for fast, reliable coverage across offices, shops, restaurants and venues.",
  },
  {
    icon: Cable,
    title: "Network Cabling",
    description: "Tidy structured cabling for desks, access points and equipment, planned so it is easy to extend later.",
  },
  {
    icon: Router,
    title: "Routers & Switches",
    description: "The core network equipment chosen, configured and installed for the size of your business.",
  },
  {
    icon: ShieldCheck,
    title: "Firewalls & Network Security",
    description: "A firewall between your business and the internet, configured to keep unwanted traffic out.",
  },
  {
    icon: Users,
    title: "Staff & Guest Wi-Fi",
    description: "Separate networks so customers get internet access without reaching your business devices and files.",
  },
];

const steps = [
  { icon: ClipboardCheck, title: "Survey", text: "We visit, measure coverage needs and agree what the network must do." },
  { icon: Network, title: "Plan", text: "You get a clear plan and quote: equipment, cabling and timeline." },
  { icon: Wrench, title: "Install", text: "We install and configure everything, then test coverage across the space." },
  { icon: Rocket, title: "Hand Over", text: "We walk your team through it and stay on call if anything needs changing." },
];

export default function ITClient({ faqs }: { faqs: FAQ[] }) {
  return (
    <>
      <PageHero
        eyebrow="IT Solutions"
        lead="IT Solutions"
        accent="in Sri Lanka"
        description="Business networks and Wi-Fi installed properly, plus the websites, software and AI your business runs on, from one team based in Colombo."
      />

      <FeatureGrid
        index="01"
        eyebrow="Networks"
        lead="Business Network &"
        accent="Wi-Fi Installation"
        description="Fast, secure networks for offices, shops and venues in Colombo and across Sri Lanka."
        items={network}
      />

      {/* One partner for the network and the software */}
      <section className="border-y border-line bg-bg-soft py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <SectionHeading index="02" eyebrow="Beyond the network" lead="One IT Partner," accent="Start to Finish" />
          <Reveal className="space-y-6 text-lg leading-relaxed text-muted">
            <p>
              Most businesses end up with one company for the office network, another for the website and a third for
              software. We cover all of it, so nothing falls between suppliers.
            </p>
            <p>
              Alongside networks we build{" "}
              <Link href={servicePath("web")} className="link-underline text-fg">
                websites, online stores and custom web applications
              </Link>
              , set up{" "}
              <Link href={servicePath("ai")} className="link-underline text-fg">
                AI chatbots and workflow automation
              </Link>{" "}
              that save your team time, and keep your site secure with{" "}
              <Link href={servicePath("maintenance")} className="link-underline text-fg">
                monthly website maintenance
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <ProcessSection index="03" lead="How We" accent="Work" steps={steps} />

      <FAQSection index="04" faqs={faqs} />

      <RelatedServices current="it" />

      <CTASection
        lead="Need a Network"
        accent="That Just Works"
        trail="?"
        description="Tell us about your space and we'll plan the right setup, with a clear quote."
        primary={{ label: "Get a Quote", href: "/contact" }}
      />
    </>
  );
}
