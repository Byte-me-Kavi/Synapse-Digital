"use client";

import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/ui/CTASection";
import EmblemWatermark from "@/components/ui/EmblemWatermark";
import { CaseStudies, PlatformStrip } from "@/components/social/SocialShared";
import { BentoCard, BentoGrid } from "@/components/bento/Bento";
import {
  CadenceVisual,
  LogoDesignVisual,
  PaidAdsVisual,
  ReelsVisual,
  SocialReportsVisual,
} from "@/components/bento/visuals";

const services = [
  {
    title: "Content Creation",
    description: "Posts, reels and videos made for each platform, posted on schedule.",
    features: ["Posts & carousels", "Reels & short videos", "AI-generated videos", "Presentation videos"],
    visual: <ReelsVisual />,
  },
  {
    title: "Paid Advertising",
    description: "Ad campaigns that bring real customers, not just likes.",
    features: ["Meta, Google, TikTok & YouTube ads", "Ad creative design", "Audience targeting", "Budget & ROI tracking"],
    visual: <PaidAdsVisual />,
  },
  {
    title: "Design & Branding",
    description: "A consistent look everywhere your brand appears.",
    features: ["Logo design", "Covers & banners", "Profile pictures", "Post & story graphics"],
    visual: <LogoDesignVisual />,
  },
  {
    title: "Reports & Growth",
    description: "Monthly reports that show your growth and what to do next.",
    features: ["Follower & engagement tracking", "Best-performing content", "Competitor benchmarking", "Social media SEO"],
    visual: <SocialReportsVisual />,
  },
];

const packages = [
  {
    title: "Starter Package",
    description: "Perfect for small businesses just getting started on social media",
    features: [
      "12 posts per month (3/week)",
      "2 social platforms (Instagram + Facebook)",
      "Content creation & graphics",
      "Hashtag research",
      "Monthly performance report",
    ],
    perWeek: 3 as const,
  },
  {
    title: "Growth Package",
    description: "For businesses serious about growing their social media presence",
    features: [
      "20 posts per month (5/week)",
      "3 platforms (+ TikTok or YouTube)",
      "Stories & Reels content",
      "Community management (reply to comments)",
      "Bi-weekly strategy calls",
      "Competitor analysis",
    ],
    perWeek: 5 as const,
    featured: true,
  },
  {
    title: "Full Service Package",
    description: "Complete social media management - we handle everything for you",
    features: [
      "30 posts per month (daily posting)",
      "All major platforms",
      "Influencer collaboration setup",
      "Paid ad campaign management",
      "24/7 community management",
      "Weekly strategy & reporting",
      "Guaranteed growth: 1000+ followers in 90 days",
    ],
    perWeek: 7 as const,
  },
];

export default function SocialMediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Social Media"
        lead="Social Media"
        accent="Management"
        description="We create content, post it, run your ads and grow your followers. You focus on running your business."
      >
        <PlatformStrip />
      </PageHero>

      {/* What we do */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            index="01"
            eyebrow="Services"
            lead="Everything Your"
            accent="Socials Need"
            className="mb-14 md:mb-16"
          />
          <BentoGrid count={services.length}>
            {services.map(({ title, description, features, visual }, i) => (
              <BentoCard
                key={title}
                index={i}
                count={services.length}
                title={title}
                description={description}
                features={features}
                visual={visual}
              />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="relative scroll-mt-24 overflow-hidden border-y border-line bg-bg-soft py-24 md:py-32">
        <EmblemWatermark className="-right-24 -top-10" size="h-[26rem]" />
        <div className="container-x relative">
          <SectionHeading
            index="02"
            eyebrow="Packages"
            lead="Pricing"
            accent="Packages"
            description="Pick a starting point. Every package can be customized."
            className="mb-14 md:mb-16"
          />
          <BentoGrid count={2} className="lg:grid-cols-3">
            {packages.map(({ title, description, features, perWeek, featured }, i) => (
              <BentoCard
                key={title}
                index={i}
                count={2}
                side={false}
                title={title}
                description={description}
                features={features}
                featuresLabel="What's Included:"
                featureStyle="list"
                visual={<CadenceVisual perWeek={perWeek} />}
                className={featured ? "border-transparent" : undefined}
                style={
                  featured
                    ? {
                        background:
                          "linear-gradient(var(--surface), var(--surface)) padding-box, linear-gradient(140deg, #FF3489, #FF7DB4) border-box",
                      }
                    : undefined
                }
              />
            ))}
          </BentoGrid>
        </div>
      </section>

      <CaseStudies index="03" />

      <CTASection
        lead="Ready to Grow Your"
        accent="Following"
        trail="?"
        description="Start with a free social media audit. We'll show you exactly what content will work for your business."
        primary={{ label: "Get Free Audit", href: "/contact" }}
        secondary={{ label: "See Packages", href: "#packages" }}
      />
    </>
  );
}
