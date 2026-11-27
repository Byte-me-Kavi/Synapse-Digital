import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a verification build run alongside `npm run dev` without sharing .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    // Serve AVIF where supported, WebP otherwise
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Old URLs → new service landing pages (301 = moved permanently)
    return [
      { source: "/services", destination: "/website-development-sri-lanka", statusCode: 301 },
      { source: "/social-media-management", destination: "/digital-marketing-sri-lanka", statusCode: 301 },
      { source: "/social", destination: "/digital-marketing-sri-lanka#packages", statusCode: 301 },
      { source: "/ai-solutions", destination: "/ai-automation-services", statusCode: 301 },
    ];
  },
};

export default nextConfig;
