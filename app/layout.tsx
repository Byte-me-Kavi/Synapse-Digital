import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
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
  metadataBase: new URL("https://synapsedigital.dev"),
  title: {
    default: "Synapse Digital | Web Design & Marketing Agency Sri Lanka",
    template: "%s | Synapse Digital",
  },
  description:
    "Premium web design, AI solutions, SEO and social media marketing agency in Colombo. Websites, AI chatbots, workflow automation and business networks.",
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
  authors: [{ name: "Synapse Digital (Pvt) Ltd", url: "https://synapsedigital.dev" }],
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
    url: "https://synapsedigital.dev",
    title: "Synapse Digital | Web Excellence & Growth",
    description:
      "Transform your business with premium web design, AI solutions and SEO. The leading digital agency in Sri Lanka.",
    siteName: "Synapse Digital",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Synapse Digital" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Synapse Digital | Web & Marketing",
    description: "Premium web solutions and analytics for forward-thinking businesses.",
    images: ["/og-image.png"],
    creator: "@synapsedigital",
  },
  // Favicon / app icons come from app/icon.png, app/apple-icon.png and app/favicon.ico
  category: "technology",
  alternates: {
    canonical: "https://synapsedigital.dev",
  },
  // Geo-tags for Local SEO ranking
  other: {
    "geo.region": "LK-1", // Western Province
    "geo.placename": "Colombo",
    "geo.position": "6.8968;79.8769", // Kirulapone coordinates
    ICBM: "6.8968, 79.8769",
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
        <ThemeProvider>
          <IntroOverlay />
          <JsonLd />
          <Navbar />
          <main className="relative w-full flex-1">{children}</main>
          <Footer />
          <ContactDock />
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
