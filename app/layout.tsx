import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/seo/JsonLd";
import Analytics, { GtmNoScript } from "@/components/seo/Analytics";
import CookieBanner from "@/components/CookieBanner";
import { SITE_URL, graph, organizationSchema } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactDock from "@/components/ContactDock";
import IntroOverlay from "@/components/IntroOverlay";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { introSkipScript, themeInitScript } from "@/lib/inlineScripts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Italic serif accent — echoes the serif δ in the Synapse Digital mark
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#101014" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Synapse Digital | Web Development & Digital Marketing Agency Sri Lanka",
    template: "%s | Synapse Digital",
  },
  description:
    "Synapse Digital helps businesses grow with professional website development, SEO, digital marketing, AI automation and website maintenance services in Sri Lanka and worldwide.",
  keywords: [
    "Web Design Sri Lanka",
    "Digital Marketing Agency Colombo",
    "SEO Services Sri Lanka",
    "Social Media Management",
    "AI Chatbot Development",
    "AI Workflow Automation",
    "Business Wi-Fi & Network Installation",
    "Website UX Consulting",
    "Web Development Company",
    "Next.js Developers",
  ],
  authors: [{ name: "Synapse Digital (Pvt) Ltd", url: SITE_URL }],
  creator: "Synapse Digital (Pvt) Ltd",
  publisher: "Synapse Digital (Pvt) Ltd",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Synapse Digital",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Synapse Digital" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
  // Favicon / app icons come from app/icon.png, app/apple-icon.png and app/favicon.ico
  category: "technology",
  // Geo-tags for Local SEO ranking
  other: {
    "geo.region": "LK-1", // Western Province
    "geo.placename": "Colombo",
    "geo.position": "6.9271;79.8612", // Colombo
    ICBM: "6.9271, 79.8612",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript + introSkipScript }} />
      </head>
      <body
        className={`relative flex min-h-screen w-full flex-col overflow-x-hidden bg-bg text-fg antialiased`}
      >
        <GtmNoScript />
        <ThemeProvider>
          <IntroOverlay />
          <JsonLd data={graph(organizationSchema())} />
          <Navbar />
          <main className="relative w-full flex-1">{children}</main>
          <Footer />
          <ContactDock />
          <Analytics />
          <CookieBanner />
        </ThemeProvider>

        {/* <script
          async
          src="https://navlens-rho.vercel.app/tracker.js"
          data-site-id="a2ec32a6-21bb-4bdc-b89e-c09145df7fac"
          data-api-key="89c0fb13-a17e-4b96-8d59-8fba10f51fed"
          data-api-host="https://navlens-rho.vercel.app"
        ></script> */}
      </body>
    </html>
  );
}
