import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // /social was merged into the Social Media Management page
      { source: "/social", destination: "/social-media-management#packages", permanent: true },
    ];
  },
};

export default nextConfig;
