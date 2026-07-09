import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "talvirealty.idxbroker.com" },
      { protocol: "https", hostname: "**.idxbroker.com" },
    ],
  },
};

export default nextConfig;
