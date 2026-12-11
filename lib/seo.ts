import type { Metadata } from "next";
import { LEADERS } from "./leaders";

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
/** Brand shown in page titles and social cards (legal name builds trust in search results). */
export const TITLE_BRAND = LEGAL_NAME;
/** Business registration (Certificate of Incorporation, Companies Act No. 7 of 2007). */
export const COMPANY_REG = {
  number: "PV 00383303",
  incorporated: "2026-12-10",
  incorporatedLabel: "10 December 2026",
  registry: "Department of the Registrar of Companies, Sri Lanka",
  type: "Private limited company",
} as const;
/** Office address: used in the footer, contact page, legal pages and structured data. */
export const ADDRESS = {
  street: "UCSC Building Complex, 35 Reid Ave",
  locality: "Colombo 7",
  city: "Colombo",
  country: "LK",
  full: "UCSC Building Complex, 35 Reid Ave, Colombo 7",
  mapsUrl: "https://maps.google.com/?q=UCSC+Building+Complex,+35+Reid+Avenue,+Colombo+7,+Sri+Lanka",
} as const;

/** Office coordinates (UCSC, Reid Ave, Colombo 7): used in geo meta tags and structured data. */
export const GEO = { lat: 6.9022, lng: 79.8612 } as const;

export const CONTACT_EMAIL = "synapsedigitaldev@gmail.com";
export const CONTACT_PHONE = "+94769082192";
export const WHATSAPP_URL = "https://wa.me/94769082192";

/** Only real, active profiles belong here (used for schema.org sameAs). */
export const SOCIAL_PROFILES = [
  "https://www.facebook.com/profile.php?id=61585913559432",
  "https://www.tiktok.com/@synapse_digital_dev",
];

export type PageKey =
  | "home"
  | "web"
  | "marketing"
  | "seo"
  | "ai"
  | "it"
  | "maintenance"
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
    title: "Web Design, Digital Marketing, AI & IT Solutions in Colombo | Synapse Digital",
    absoluteTitle: true,
    description:
      "Synapse Digital is a Colombo agency for web design and development, digital marketing, SEO, AI chatbots and automation, and IT and network solutions for businesses across Sri Lanka.",
    name: "Home",
    lastModified: "2026-11-28",
  },
  web: {
    path: "/website-development-sri-lanka",
    title: "Web Design & Website Development Company in Sri Lanka",
    description:
      "Web design and website development in Colombo, Sri Lanka: business websites, e-commerce stores, custom web applications and redesigns that are fast, mobile-friendly and ready for Google.",
    name: "Website Development",
    lastModified: "2026-11-28",
  },
  marketing: {
    path: "/digital-marketing-sri-lanka",
    title: "Digital Marketing Agency in Colombo, Sri Lanka | Social Media & Ads",
    description:
      "Digital marketing agency in Colombo, Sri Lanka: social media management, Facebook, Instagram, TikTok and Google ads, and content marketing that bring you real customers.",
    name: "Digital Marketing",
    lastModified: "2026-11-28",
  },
  seo: {
    path: "/seo-services-sri-lanka",
    title: "SEO Services in Sri Lanka | SEO Company in Colombo",
    description:
      "SEO services in Sri Lanka from a Colombo SEO company: keyword research, technical and on-page SEO, local SEO, website audits and monthly SEO to help customers find you on Google.",
    name: "SEO Services",
    lastModified: "2026-11-28",
  },
  ai: {
    path: "/ai-automation-services",
    title: "AI Solutions & AI Chatbot Development in Sri Lanka",
    description:
      "AI solutions for businesses in Sri Lanka: AI chatbot development, workflow and business process automation, AI integrations and custom AI solutions, from our team in Colombo.",
    name: "AI Automation",
    lastModified: "2026-11-28",
  },
  it: {
    path: "/it-solutions-sri-lanka",
    title: "IT Solutions in Sri Lanka | Business Networks & Wi-Fi Installation",
    description:
      "IT solutions for businesses in Colombo and across Sri Lanka: office network and Wi-Fi installation, cabling, routers and firewalls, plus custom software, websites and AI from one team.",
    name: "IT Solutions",
    lastModified: "2026-11-28",
  },
  maintenance: {
    path: "/website-maintenance",
    title: "Website Maintenance Services in Sri Lanka | Updates, Security & Backups",
    description:
      "Monthly website maintenance in Sri Lanka: security updates, backups, performance optimization, bug fixing and monitoring, so your website stays fast, safe and working.",
    name: "Website Maintenance",
    lastModified: "2026-11-28",
  },
  projects: {
    path: "/projects",
    title: "Our Work | Website Projects & Case Studies",
    description:
      "Case studies of websites built by Synapse Digital for businesses in Sri Lanka, from an HVAC manufacturer to a fire safety company, plus our own analytics platform.",
    name: "Projects",
    lastModified: "2026-11-27",
  },
  about: {
    path: "/about",
    title: "About Us | Meet the Team",
    description:
      "Synapse Digital (Pvt) Ltd (company no. PV 00383303) is a registered Colombo web development, digital marketing, AI and IT company. Meet our team.",
    name: "About",
    lastModified: "2026-12-11",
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
    lastModified: "2026-12-11",
  },
  terms: {
    path: "/terms",
    title: "Terms of Service",
    description: "The terms that apply to projects and services provided by Synapse Digital (Pvt) Ltd.",
    name: "Terms of Service",
    lastModified: "2026-12-11",
  },
  refund: {
    path: "/refund-policy",
    title: "Refund Policy",
    description: "Synapse Digital's refund policy for custom quotes, deposits and project cancellations.",
    name: "Refund Policy",
    lastModified: "2026-12-11",
  },
};

// Matches the canonical Next.js emits (no trailing slash on the home page)
export const absoluteUrl = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/** Metadata for any page (used by dynamic routes such as case studies and blog posts). */
export function buildMetadata(opts: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}): Metadata {
  const url = absoluteUrl(opts.path);
  const image = opts.image ?? "/og-image.png";
  const socialTitle = `${opts.title} | ${TITLE_BRAND}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: opts.type ?? "website",
      locale: "en_US",
      url,
      siteName: TITLE_BRAND,
      title: socialTitle,
      description: opts.description,
      images: [{ url: image, alt: opts.title }],
      ...(opts.type === "article"
        ? { publishedTime: opts.publishedTime, modifiedTime: opts.modifiedTime, authors: opts.authors }
        : {}),
    },
    twitter: { card: "summary_large_image", title: socialTitle, description: opts.description, images: [image] },
  };
}

/** Per-page metadata: unique title/description, self-referencing canonical, matching OG/Twitter. */
export function pageMetadata(key: PageKey): Metadata {
  const p = PAGES[key];
  const url = absoluteUrl(p.path);
  const socialTitle = p.absoluteTitle ? p.title : `${p.title} | ${TITLE_BRAND}`;
  return {
    title: p.absoluteTitle ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: TITLE_BRAND,
      title: socialTitle,
      description: p.description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: TITLE_BRAND }],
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
    alternateName: LEGAL_NAME,
    description: PAGES.home.description,
    // Registered company: lets search engines and AI assistants verify the business
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Company registration number (Sri Lanka)",
      name: "Company number",
      value: COMPANY_REG.number,
    },
    foundingDate: COMPANY_REG.incorporated,
    foundingLocation: { "@type": "Place", name: "Colombo, Sri Lanka" },
    member: LEADER_REFS,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-stacked-black.png`,
    image: `${SITE_URL}/og-image.png`,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.city,
      addressRegion: "Western Province",
      addressCountry: ADDRESS.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: GEO.lat, longitude: GEO.lng },
    hasMap: ADDRESS.mapsUrl,
    areaServed: [
      { "@type": "City", name: "Colombo" },
      { "@type": "Country", name: "Sri Lanka" },
      "United Kingdom",
      "United States",
      "Australia",
    ],
    knowsAbout: [
      "Web design",
      "Website development",
      "E-commerce development",
      "Web application development",
      "Digital marketing",
      "Social media marketing",
      "Search engine optimization",
      "AI chatbots",
      "Business process automation",
      "Network installation",
      "Business Wi-Fi",
    ],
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

/** Stable @id for a leader's Person entity (defined in full on /about). */
export const personId = (name: string) => `${SITE_URL}/about#${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
const LEADER_REFS = LEADERS.map((l) => ({ "@type": "Person", "@id": personId(l.name), name: l.name, jobTitle: l.role }));

/** Site name for Google (must live on the home page). */
export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: LEGAL_NAME,
    alternateName: SITE_NAME,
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

/** Breadcrumbs for nested pages, e.g. [{name:"Projects", path:"/projects"}, {name:"X", path:"/projects/x"}]. */
export function breadcrumbTrail(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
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

/** FAQ structured data. Only for questions and answers that are visible on the same page. */
export function faqSchema(key: PageKey, faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(PAGES[key].path)}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Wraps nodes in a single @graph document. */
export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
