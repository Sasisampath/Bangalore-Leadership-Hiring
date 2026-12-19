import type { Metadata } from "next";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/$/, "");

export const PAGE_TITLE = "Bangalore Leadership Hiring | Jazz Updates";
export const PAGE_DESCRIPTION =
  "Discover curated senior leadership opportunities across AI, technology and enterprise software companies in Bangalore.";

// Not approved for search indexing yet. To launch publicly, set NEXT_PUBLIC_ALLOW_INDEXING=true in Vercel.
export const ROBOTS: NonNullable<Metadata["robots"]> =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? { index: true, follow: true } : { index: false, follow: false };
