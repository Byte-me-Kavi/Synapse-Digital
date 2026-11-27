import type { Metadata } from "next";

/**
 * Single source of truth for SEO: the canonical origin, every indexable page
 * (title, description, last real update) and JSON-LD builders.
 *
 * The site is served on www (the apex redirects there), so every canonical,
 * sitemap entry and structured-data URL uses www.
 */
export const SITE_URL = "https://www.synapsedigital.dev";
export const SITE_NAME = "Synapse Digital";
export const LEGAL_NAME = "Synapse Digital (Pvt) Ltd";
export const CONTACT_EMAIL = "synapsedigitaldev@gmail.com";
export const CONTACT_PHONE = "+94702735724";
export const WHATSAPP_URL = "https://wa.me/94702735724";

/** Only real, active profiles belong here (used for schema.org sameAs). */
export const SOCIAL_PROFILES = [
  "https://www.facebook.com/profile.php?id=61585913559432",
  "https://www.tiktok.com/@synapse_digital_dev",
];

export type PageKey =
  | "home"
  | "services"
  | "ai"
  | "social"
  | "projects"
  | "about"
  | "contact"
  | "privacy"
  | "terms"
  | "refund";

interface PageSeo {
  path: string;
  /** Rendered through the "%s | Synapse Digital" template unless absolute */
  title: string;
  absoluteTitle?: boolean;
  description: string;
  /** Breadcrumb label */
  name: string;
  /** Date of the last meaningful content change (YYYY-MM-DD). Update when the page changes. */
  lastModified: string;
}

export const PAGES: Record<PageKey, PageSeo> = {
  home: {
    path: "/",
    title: "Synapse Digital | Web Development & Digital Marketing Agency Sri Lanka",
    absoluteTitle: true,
    description:
      "Synapse Digital helps businesses grow with professional website development, SEO, digital marketing, AI automation and website maintenance services in Sri Lanka and worldwide.",
    name: "Home",
    lastModified: "2026-11-27",
  },
  services: {
    path: "/services",
    title: "Website Development Sri Lanka | Business, E-Commerce & Landing Pages",
    description:
      "Custom website development in Sri Lanka: landing pages, business websites, e-commerce stores and portfolios. Fast, mobile-friendly and built to bring you customers.",
    name: "Website Development",
    lastModified: "2026-11-27",
  },
  ai: {
    path: "/ai-solutions",
    title: "AI Chatbots & Workflow Automation Services",
    description:
      "AI chatbots that answer your website visitors 24/7 and workflow automations that take repetitive work off your team. Built and trained for your business.",
    name: "AI Solutions",
    lastModified: "2026-11-27",
  },
  social: {
    path: "/social-media-management",
    title: "Social Media Management & Digital Marketing Sri Lanka",
    description:
      "Social media management in Sri Lanka: content creation, paid ads on Meta, Google and TikTok, design and monthly growth reports. See our packages.",
    name: "Social Media Management",
    lastModified: "2026-11-27",
  },
  projects: {
    path: "/projects",
    title: "Our Work | Website & Software Projects",
    description:
      "Websites and platforms built by Synapse Digital, including landing pages, business websites and our own analytics SaaS. See the live projects.",
    name: "Projects",
    lastModified: "2026-11-27",
  },
  about: {
    path: "/about",
    title: "About Us | Meet the Team",
    description:
      "Synapse Digital (Pvt) Ltd is a Colombo-based web development and digital marketing company. Meet our leaders and learn how we work.",
    name: "About",
    lastModified: "2026-11-27",
  },
  contact: {
    path: "/contact",
    title: "Contact Us | Free Consultation & Quote",
    description:
      "Contact Synapse Digital for a free consultation and a custom quote. Call, WhatsApp or email us, or send your project details through the form.",
    name: "Contact",
    lastModified: "2026-11-27",
  },
  privacy: {
    path: "/privacy",
    title: "Privacy Policy",
    description: "How Synapse Digital collects, uses and protects your personal information.",
    name: "Privacy Policy",
    lastModified: "2026-11-26",
  },
  terms: {
    path: "/terms",
    title: "Terms of Service",
    description: "The terms that apply to projects and services provided by Synapse Digital (Pvt) Ltd.",
    name: "Terms of Service",
    lastModified: "2026-11-26",
  },
  refund: {
    path: "/refund-policy",
    title: "Refund Policy",
    description: "Synapse Digital's refund policy for custom quotes, deposits and project cancellations.",
    name: "Refund Policy",
    lastModified: "2026-11-26",
  },
};

// Matches the canonical Next.js emits (no trailing slash on the home page)
export const absoluteUrl = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/** Per-page metadata: unique title/description, self-referencing canonical, matching OG/Twitter. */
export function pageMetadata(key: PageKey): Metadata {
  const p = PAGES[key];
  const url = absoluteUrl(p.path);
  const socialTitle = p.absoluteTitle ? p.title : `${p.title} | ${SITE_NAME}`;
  return {
    title: p.absoluteTitle ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title: socialTitle,
      description: p.description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: p.description,
      images: ["/og-image.png"],
    },
  };
}

/* ───────────────────────── JSON-LD builders ───────────────────────── */

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** The business itself. Only facts that are true and shown on the site. */
export function organizationSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: SITE_NAME,
    legalName: LEGAL_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-stacked-black.png`,
    image: `${SITE_URL}/og-image.png`,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Colombo",
      addressCountry: "LK",
    },
    areaServed: ["Sri Lanka", "United Kingdom", "United States", "Australia"],
    sameAs: SOCIAL_PROFILES,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: CONTACT_PHONE,
      email: CONTACT_EMAIL,
      availableLanguage: ["English"],
    },
  };
}

/** Site name for Google (must live on the home page). */
export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: LEGAL_NAME,
    url: SITE_URL,
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(key: PageKey) {
  const p = PAGES[key];
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: p.name, item: absoluteUrl(p.path) },
    ],
  };
}

export function serviceSchema(key: PageKey, serviceType: string, offers: string[]) {
  const p = PAGES[key];
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(p.path)}#service`,
    name: p.name,
    serviceType,
    description: p.description,
    url: absoluteUrl(p.path),
    provider: { "@id": ORG_ID },
    areaServed: ["Sri Lanka", "United Kingdom", "United States", "Australia"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: p.name,
      itemListElement: offers.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };
}

/** Wraps nodes in a single @graph document. */
export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
