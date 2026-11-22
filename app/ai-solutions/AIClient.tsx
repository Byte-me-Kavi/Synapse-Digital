"use client";

import { Lightbulb, Rocket, Wrench } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/ui/CTASection";
import EmblemWatermark from "@/components/ui/EmblemWatermark";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { BentoCard, BentoGrid } from "@/components/bento/Bento";
import { AutomationVisual, ChatbotVisual } from "@/components/bento/visuals";

const solutions = [
  {
    title: "AI Website Chatbot",
    description:
      "A chatbot trained on your business that answers questions, captures leads and books calls, day and night.",
    features: ["Trained on your services & FAQs", "Captures leads for you", "Hands over to your team when needed", "Available 24/7"],
    visual: <ChatbotVisual />,
  },
  {
    title: "AI Workflow Automation",
    description:
      "We connect your tools and let AI handle the repetitive work, so enquiries, data and follow-ups move on their own.",
    features: ["Sorts & replies to enquiries", "Syncs forms, sheets & CRM", "Writes reports & summaries", "Automatic follow-up emails"],
    visual: <AutomationVisual />,
  },
];

const steps = [
  { icon: Lightbulb, title: "Understand", text: "We find where your team loses the most time." },
  { icon: Wrench, title: "Build", text: "We set up and train the chatbot or automation on your business." },
  { icon: Rocket, title: "Improve", text: "We track results and keep tuning it as you grow." },
];

export default function AIClient() {
  return (
    <>
      <PageHero
        eyebrow="AI Solutions"
        lead="AI Is The New"
        accent="Electricity."
        description={
          <>
            <span className="block italic text-fg/90">
              &ldquo;Just as electricity transformed almost everything 100 years ago, today I actually have a hard
              time thinking of an industry that I don&apos;t think AI will transform in the next several years.&rdquo;
            </span>
            <span className="mt-6 flex items-center gap-3 text-base not-italic">
              <span className="h-px w-8 bg-line-strong" />
              <span>
                <span className="font-medium text-fg">Andrew Ng</span>
                <span className="text-subtle"> · AI Researcher, Educator &amp; Entrepreneur</span>
              </span>
            </span>
          </>
        }
      />

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading index="01" eyebrow="What we build" lead="Two Ways AI" accent="Saves You Time" className="mb-14 md:mb-16" />
          <BentoGrid count={solutions.length}>
            {solutions.map((s, i) => (
              <BentoCard
                key={s.title}
                index={i}
                count={solutions.length}
                title={s.title}
                description={s.description}
                features={s.features}
                visual={s.visual}
              />
            ))}
          </BentoGrid>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-line bg-bg-soft py-24 md:py-32">
        <EmblemWatermark className="-right-24 -top-10" size="h-[26rem]" />
        <div className="container-x relative">
          <SectionHeading index="02" eyebrow="Process" lead="How It" accent="Works" className="mb-14 md:mb-16" />
          <Stagger className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <StaggerItem key={title} className="bg-bg p-8 md:p-10">
                <div className="mb-10 flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="serif-accent text-4xl text-line-strong">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mb-2 text-2xl font-medium tracking-[-0.02em] text-fg">{title}</h3>
                <p className="leading-relaxed text-muted">{text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection
        lead="Ready to Put"
        accent="AI to Work"
        trail="?"
        description="Tell us what takes up your team's time and we'll show you what can be automated."
        primary={{ label: "Book a Free Consultation", href: "/contact" }}
      />
    </>
  );
}
