import type { NextConfig } from "next";

// Fully static export: Vercel serves out/ from its CDN, no server or backend needed.
const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  devIndicators: false,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
