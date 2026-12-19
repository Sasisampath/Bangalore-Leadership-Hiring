import type { Metadata } from "next";
import localFont from "next/font/local";
import { PAGE_DESCRIPTION, PAGE_TITLE, ROBOTS, SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = localFont({ src: "./fonts/inter.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  robots: ROBOTS,
  openGraph: { type: "website", locale: "en_IN", siteName: "JazzHQ", title: PAGE_TITLE, description: PAGE_DESCRIPTION },
  twitter: { card: "summary", title: PAGE_TITLE, description: PAGE_DESCRIPTION },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
