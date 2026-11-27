import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF where supported, WebP otherwise
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // /social was merged into the Social Media Management page
      { source: "/social", destination: "/social-media-management#packages", permanent: true },
    ];
  },
};

export default nextConfig;
