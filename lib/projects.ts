/**
 * Portfolio data shared by /projects and the case-study pages.
 *
 * Everything here is based on what is publicly visible on each live site.
 * Do not add results, testimonials or client requirements unless the client
 * has confirmed them — the optional fields below stay empty until then.
 */

export type ProjectCategory = "web" | "landing" | "saas";

export interface Project {
  slug: string;
  name: string;
  /** Legal/business name as shown on the client's site */
  client: string;
  category: ProjectCategory;
  industry: string;
  location: string;
  status: string;
  url: string;
  managedFacebook?: string;
  /** One-line summary for cards and meta descriptions */
  summary: string;
  logo?: { src: string; w: number; h: number };
  screenshots: { desktop: string; mobile?: string };
  tech: string[];
  /** Has a full case-study page at /projects/[slug] */
  caseStudy: boolean;
  overview?: string[];
  /** What the site is built to do (observable goals) */
  goals?: string[];
  features?: { title: string; description: string }[];
  pages?: string[];
  services?: { label: string; href: string }[];
  /** Confirmed, measurable results only (add with the client's approval) */
  results?: string[];
  /** A real client quote, with permission */
  testimonial?: { quote: string; author: string; role?: string };
}

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  web: "Website",
  landing: "Landing Page",
  saas: "SaaS Platform",
};

export const PROJECTS: Project[] = [
  {
    slug: "kandyan-arts",
    name: "Kandyan Arts",
    client: "Kandyan Arts",
    category: "web",
    industry: "jewellery",
    location: "Sri Lanka",
    status: "Live",
    url: "https://www.kandyanarts.lk/",
    managedFacebook: "https://www.facebook.com/profile.php?id=61555918591535",
    summary:
      "We built the Kandyan Arts online store for made-to-order jewellery, medals and metal wall art. We also manage the brand’s Facebook page.",
    logo: { src: "/companies/kandyan-arts.png", w: 512, h: 512 },
    screenshots: {
      desktop: "/projects/kandyan-arts-desktop.jpg",
      mobile: "/projects/kandyan-arts-mobile.jpg",
    },
    tech: ["Next.js", "React"],
    caseStudy: true,
    overview: [
      "Kandyan Arts makes personalised gifts in Sri Lanka. Customers can order a pendant with a name, a medal with a logo or a metal portrait based on a photo.",
      "We built a store where shoppers can browse designs and personalise an item or request a custom piece. We also manage Kandyan Arts on Facebook, where customers can discover the brand’s work.",
    ],
    goals: [
      "Make it easy to compare designs, materials and prices on a phone",
      "Give customers a choice between personalising a listed design and requesting a custom order",
      "Show delivery and payment options before checkout",
    ],
    features: [
      { title: "Shop by category", description: "Shoppers can browse pendants, necklaces, medals and wall art with photos and prices in Sri Lankan rupees." },
      { title: "Personalised orders", description: "Customers can choose a design to personalise or contact the team about a custom piece." },
      { title: "Ordering and support", description: "The shop highlights islandwide delivery and cash on delivery, with WhatsApp help for product questions." },
    ],
    pages: ["Home", "Shop", "Custom orders", "About", "Contact", "Cart"],
    services: [
      { label: "Website Development", href: "/website-development-sri-lanka" },
      { label: "Social Media Management", href: "/digital-marketing-sri-lanka" },
    ],
  },
  {
    slug: "ceylon-air-duct",
    name: "Ceylon Air Duct",
    client: "Ceylon Air Duct Pvt Ltd",
    category: "landing",
    industry: "HVAC manufacturing & supply",
    location: "Sri Lanka",
    status: "Live",
    url: "https://ceylonairduct.com",
    summary:
      "A single-page website for an HVAC ductwork manufacturer and supplier in Sri Lanka, built to showcase its products and turn visits into quote requests.",
    logo: { src: "/companies/air-duct.png", w: 616, h: 405 },
    screenshots: {
      desktop: "/projects/ceylon-air-duct-desktop.jpg",
      mobile: "/projects/ceylon-air-duct-mobile.jpg",
    },
    tech: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    caseStudy: true,
    overview: [
      "Ceylon Air Duct Pvt Ltd manufactures and supplies ductwork, grills, diffusers and HVAC components for industrial and commercial buildings across Sri Lanka.",
      "We built a fast, single-page website that presents the company's manufactured and imported product range, shows real site work and the factory team, and makes it easy for contractors to get in touch for a quote.",
    ],
    goals: [
      "Present the full product range clearly, separating manufactured and imported items",
      "Build trust with photos of real installations, the factory and company events",
      "Make requesting a quote effortless: call, WhatsApp, or email drawings directly",
    ],
    features: [
      {
        title: "Product catalogue",
        description:
          "Cards for square ducts, spiral ducts, grills and diffusers, volume control dampers and sound attenuators, each labelled as manufactured or imported.",
      },
      {
        title: "Recent site work",
        description: "Highlighted projects, including a pharmaceutical plant and a soft drinks can plant.",
      },
      {
        title: "Filterable photo gallery",
        description: "Photos grouped into categories such as site work, the grills line, the factory and team, and company events.",
      },
      {
        title: "Quote-first contact",
        description:
          "A persistent “Request a quote” button, with call, WhatsApp and “email your drawings” options, plus business hours and locations.",
      },
      {
        title: "Single-page navigation",
        description: "One scrolling page with anchor links to About, Products, Projects, Gallery and Contact.",
      },
      {
        title: "Mobile-first layout",
        description: "Designed to work just as well on a phone on a job site as on a desktop.",
      },
    ],
    pages: ["Home", "About", "Products", "Projects", "Gallery", "Contact"],
    services: [
      { label: "Website Development", href: "/website-development-sri-lanka" },
      { label: "Website Maintenance", href: "/website-maintenance" },
    ],
  },
  {
    slug: "mindspex-academy",
    name: "Mindspex Academy",
    client: "Mindspex Academy",
    category: "web",
    industry: "Counselling & education",
    location: "Sri Lanka",
    status: "Live",
    url: "https://www.lotusmindspexacademy.edu.lk",
    summary:
      "A multi-page website for a counselling and psychology academy, presenting its counselling services, certificate courses and children's programmes.",
    logo: { src: "/companies/mindspex.webp", w: 486, h: 270 },
    screenshots: {
      desktop: "/projects/mindspex-academy-desktop.jpg",
      mobile: "/projects/mindspex-academy-mobile.jpg",
    },
    tech: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    caseStudy: true,
    overview: [
      "Mindspex Academy offers individual, family, child and group counselling, certificate courses in psychotherapy and counselling, and programmes for children, schools and communities across several locations in Sri Lanka.",
      "We built a multi-page website that brings all of this together in one place, so students, parents and partner schools can quickly understand what the academy offers and how to get in touch.",
    ],
    goals: [
      "Explain three different offerings (counselling, courses and programmes) without overwhelming visitors",
      "Build trust by introducing the academy's expert counsellors",
      "Help people find a nearby location and contact the academy easily",
    ],
    features: [
      {
        title: "Counselling services",
        description: "Clear sections for individual, family, child and group counselling.",
      },
      {
        title: "Course listings",
        description:
          "Certificate courses including Psychotherapy, CBT, Creative Art for Psychotherapy, and Counseling and Psychology, each with its duration.",
      },
      {
        title: "Programmes",
        description:
          "Programmes such as the Behavioral Support Program for Children, Mindfulness, Creative Art Therapy and the Pregnancy Wellness Program.",
      },
      {
        title: "Expert profiles",
        description: "Profiles of the academy's counsellors with their credentials.",
      },
      {
        title: "Galleries and sliders",
        description: "Photo sliders from real sessions and events, on the home and About pages.",
      },
      {
        title: "Locations and contact",
        description: "Location details with a Google Maps link, plus phone, email, WhatsApp community and Facebook links.",
      },
    ],
    pages: ["Home", "Courses", "Program", "About", "Contact"],
    services: [{ label: "Website Development", href: "/website-development-sri-lanka" }],
  },
  {
    slug: "new-kandy-fire",
    name: "New Kandy Fire",
    client: "New Kandy Fire",
    category: "web",
    industry: "Fire safety",
    location: "Kandy, Sri Lanka",
    status: "Live",
    url: "https://new-kandy-fire.vercel.app",
    summary:
      "A multi-page website for a Kandy-based fire safety company, covering its fire protection systems, training and maintenance services, with quote requests and emergency contact built in.",
    logo: { src: "/companies/new-kandy-fire.png", w: 1406, h: 399 },
    screenshots: {
      desktop: "/projects/new-kandy-fire-desktop.jpg",
      mobile: "/projects/new-kandy-fire-mobile.jpg",
    },
    tech: ["Next.js", "React", "Tailwind CSS", "Vercel", "NavLens Analytics"],
    caseStudy: true,
    overview: [
      "New Kandy Fire has provided end-to-end fire protection in Sri Lanka since 2015, from system design and installation to maintenance and training, for residential, commercial and industrial clients.",
      "We built a multi-page website that explains its services clearly, shows its track record, and gives visitors fast routes to an emergency call or a quote. It also runs our own NavLens analytics, with a consent banner, so the team can see how visitors use the site.",
    ],
    goals: [
      "Explain a wide range of fire safety systems and services in plain language",
      "Show credibility through past projects and safety standards",
      "Give urgent visitors an immediate way to call, and others an easy quote request",
    ],
    features: [
      {
        title: "Service catalogue",
        description:
          "Hose reel, fire hydrant and fire alarm systems, extinguisher refilling and installation, CO₂ and FM-200 flooding systems, and fire blankets.",
      },
      {
        title: "Quote and emergency paths",
        description: "A “Get Quote” button on every page, an emergency service call to action, and a quote form.",
      },
      {
        title: "Training programmes",
        description: "A fire safety training section with a call to action to book a training session.",
      },
      {
        title: "Past projects",
        description: "A showcase of completed projects, with a link to view them all.",
      },
      {
        title: "English and Sinhala",
        description: "A language option so visitors can read the site in Sinhala.",
      },
      {
        title: "Analytics with consent",
        description: "NavLens analytics (our own platform) with a cookie consent banner that offers Customize and Accept All.",
      },
    ],
    pages: ["Home", "Services", "Projects", "About Us", "Contact"],
    services: [{ label: "Website Development", href: "/website-development-sri-lanka" }],
  },
  {
    slug: "navlens-analytics",
    name: "Navlens Analytics",
    client: "Synapse Digital",
    category: "saas",
    industry: "Web analytics",
    location: "Worldwide",
    status: "Live Platform",
    url: "https://navlens-rho.vercel.app",
    summary:
      "Our own user behavior analytics platform: session recording, heatmaps, user tracking and a full analytics dashboard.",
    screenshots: { desktop: "/projects/navlens-desktop.jpg" },
    tech: ["React", "Node.js", "PostgreSQL", "Real-time Analytics", "Session Recording"],
    caseStudy: false,
  },
];

export const CASE_STUDIES = PROJECTS.filter((p) => p.caseStudy);
export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
