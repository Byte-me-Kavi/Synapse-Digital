"use client";

import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/ui/CTASection";
import EmblemWatermark from "@/components/ui/EmblemWatermark";
import { CaseStudies, PlatformStrip } from "@/components/social/SocialShared";
import { BentoCard, BentoGrid } from "@/components/bento/Bento";
import FeatureGrid from "@/components/services/FeatureGrid";
import ProcessSection from "@/components/services/ProcessSection";
import FAQSection, { type FAQ } from "@/components/services/FAQSection";
import RelatedServices from "@/components/services/RelatedServices";
import { BarChart3, Compass, Facebook, Instagram, LineChart, Megaphone, PenLine, Search, Target, Users } from "lucide-react";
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

const marketing = [
  {
    icon: Facebook,
    title: "Facebook Advertising",
    description: "Campaigns aimed at the right people by location, interests and behavior, built to bring enquiries and sales.",
  },
  {
    icon: Instagram,
    title: "Instagram Advertising",
    description: "Eye-catching feed, Stories and Reels ads that put your products in front of the audience most likely to buy.",
  },
  {
    icon: PenLine,
    title: "Content Marketing",
    description: "Useful posts, videos and articles that build trust and keep your brand in front of customers.",
  },
  {
    icon: Compass,
    title: "Marketing Strategy",
    description: "A clear plan for which channels to use, who to target and what to say, based on your goals and budget.",
  },
  {
    icon: Megaphone,
    title: "Campaign Management",
    description: "We set up, run and optimize your campaigns, and adjust budgets toward what's working.",
  },
  {
    icon: LineChart,
    title: "Google, TikTok & YouTube Ads",
    description: "When your customers are elsewhere, we extend campaigns to Google, TikTok and YouTube.",
  },
];

const steps = [
  { icon: Search, title: "Audit", text: "We review your current pages, content and competitors to find what's working." },
  { icon: Target, title: "Plan", text: "We agree goals, audience, channels and budget, and plan your content." },
  { icon: Users, title: "Launch", text: "We create the content and ads, publish on schedule and manage the community." },
  { icon: BarChart3, title: "Report & improve", text: "Monthly reports show results, and we keep improving what performs best." },
];

const faqs: FAQ[] = [
  {
    q: "Which platforms do you manage?",
    a: "Mainly Facebook, Instagram, TikTok and YouTube, plus Google Ads. We recommend the platforms where your customers actually spend their time.",
  },
  {
    q: "Do you create the content as well as post it?",
    a: "Yes. We design the graphics, edit reels and short videos, write captions and research hashtags, then post on a regular schedule.",
  },
  {
    q: "How much should I spend on ads?",
    a: "It depends on your goals, audience and competition. We'll recommend a starting budget in your quote. Ad spend is paid to the platforms separately from our management fee.",
  },
  {
    q: "How will I know if it's working?",
    a: "You get a monthly report covering follower growth, engagement, best-performing content and ad results, with recommendations for the next month.",
  },
  {
    q: "Can I customize a package?",
    a: "Yes. The packages are starting points, and every plan can be adjusted to your business, platforms and budget.",
  },
];

export default function MarketingClient() {
  return (
    <>
      <PageHero
        eyebrow="Digital Marketing"
        lead="Digital Marketing Agency"
        accent="in Sri Lanka"
        description="Social media management, Facebook, Instagram and TikTok ads, and content that brings you real customers, from our team in Colombo. We run it, you focus on your business."
      >
        <PlatformStrip />
      </PageHero>

      {/* What we do */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeading
            index="01"
            eyebrow="Social media"
            lead="Social Media"
            accent="Management"
            description="Everything your social media needs, from content to reporting."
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

      <FeatureGrid
        index="02"
        eyebrow="Ads & strategy"
        lead="Advertising &"
        accent="Strategy"
        description="Reach new customers with paid campaigns, backed by a clear plan and honest reporting."
        items={marketing}
        soft
        id="advertising"
      />

      {/* Packages */}
      <section id="packages" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
        <EmblemWatermark className="-right-24 -top-10" size="h-[26rem]" />
        <div className="container-x relative">
          <SectionHeading
            index="03"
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

      <CaseStudies index="04" className="border-y border-line bg-bg-soft py-24 md:py-32" />

      <ProcessSection index="05" lead="How We Run" accent="Campaigns" steps={steps} />

      <FAQSection index="06" faqs={faqs} />

      <RelatedServices current="marketing" />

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
