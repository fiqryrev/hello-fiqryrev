import type { Metadata } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sollertia.id";

const siteTitle =
  "Sollertia | Forward-deployed data and AI engineering | Fiqry Revadiansyah";
const siteDescription =
  "Incredible Amalgamation. Sollertia is a forward-deployed data and AI practice led by Fiqry Revadiansyah. I work inside your team and ship to production.";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: siteTitle,
    template: "%s | Sollertia",
  },
  description: siteDescription,
  authors: [{ name: "Fiqry Revadiansyah" }],
  creator: "Fiqry Revadiansyah",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: "Sollertia",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "/",
  },
};
