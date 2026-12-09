import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF where supported, WebP otherwise (SEO_REMEDIATION P1-1).
    // All images are local files in /public, so no remote patterns are needed.
    formats: ["image/avif", "image/webp"],
    // Next 16 only honors quality values listed here; 70 is used for full-bleed backgrounds.
    qualities: [70, 75],
  },
};

export default nextConfig;
