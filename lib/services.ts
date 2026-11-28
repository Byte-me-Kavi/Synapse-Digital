/**
 * The service landing pages. Used by the navbar, footer, cross-links and SEO.
 * Old URLs 301-redirect to these (see next.config.ts).
 */
export interface ServiceLink {
  key: "web" | "marketing" | "seo" | "ai" | "it" | "maintenance";
  path: string;
  name: string;
  /** Short label for navigation */
  short: string;
  blurb: string;
}

export const SERVICES: ServiceLink[] = [
  {
    key: "web",
    path: "/website-development-sri-lanka",
    name: "Website Development",
    short: "Websites",
    blurb: "Business sites, online stores and web apps",
  },
  {
    key: "marketing",
    path: "/digital-marketing-sri-lanka",
    name: "Digital Marketing",
    short: "Digital Marketing",
    blurb: "Social media, ads and content",
  },
  {
    key: "seo",
    path: "/seo-services-sri-lanka",
    name: "SEO Services",
    short: "SEO",
    blurb: "Rank on Google and get found",
  },
  {
    key: "ai",
    path: "/ai-automation-services",
    name: "AI Automation",
    short: "AI Automation",
    blurb: "Chatbots and workflow automation",
  },
  {
    key: "it",
    path: "/it-solutions-sri-lanka",
    name: "IT Solutions",
    short: "IT Solutions",
    blurb: "Business networks, Wi-Fi and IT setup",
  },
  {
    key: "maintenance",
    path: "/website-maintenance",
    name: "Website Maintenance",
    short: "Maintenance",
    blurb: "Updates, security and backups",
  },
];

export const servicePath = (key: ServiceLink["key"]) => SERVICES.find((s) => s.key === key)!.path;
