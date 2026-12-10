import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF where supported, WebP otherwise (SEO_REMEDIATION P1-1).
    // All images are local files in /public, so no remote patterns are needed.
    formats: ["image/avif", "image/webp"],
    // Next 16 only honors quality values listed here: 55 for the homepage hero,
    // 70 for other full-bleed backgrounds, 75 is the default.
    qualities: [55, 70, 75],
  },
};

export default nextConfig;
