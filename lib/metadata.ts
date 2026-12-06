import type { Metadata } from "next";

import { alternatesFor, toAbsoluteUrl } from "@/lib/i18n/routes";
import {
  getSiteUrl,
  isIndexingEnabled,
  siteConfig,
  type Locale,
} from "@/lib/site-config";

const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  id: "id_ID",
};

export const HOME_METADATA: Record<
  Locale,
  { title: string; description: string }
> = {
  en: {
    title: "Sollertia | Data & AI Consultant | Fiqry Revadiansyah",
    description:
      "Incredible Amalgamation. Sollertia is a forward-deployed data and AI practice led by Fiqry Revadiansyah. I work inside your team and ship to production.",
  },
  id: {
    title:
      "Sollertia | Rekayasa data dan AI yang turun langsung ke tim Anda | Fiqry Revadiansyah",
    description:
      "Incredible Amalgamation. Sollertia adalah praktik data dan AI yang dipimpin Fiqry Revadiansyah. Saya bekerja di dalam tim Anda sampai sistemnya berjalan di produksi.",
  },
};

export const NOT_FOUND_METADATA: Record<Locale, { title: string }> = {
  en: {
    title: "Page not found",
  },
  id: {
    title: "Halaman tidak ditemukan",
  },
};

export function formatPageTitle(pageName: string): string {
  return `${pageName} | ${siteConfig.name}`;
}

export interface PageMetadataInput {
  locale: Locale;
  path?: string;
  title: string;
  description?: string;
  isHome?: boolean;
  noIndex?: boolean;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  isHome = false,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const siteUrl = getSiteUrl();
  const fullTitle = isHome ? title : formatPageTitle(title);
  const resolvedDescription = description ?? HOME_METADATA[locale].description;
  const alternates = path ? alternatesFor(path) : null;
  const pageUrl = path ? toAbsoluteUrl(path) : siteUrl;
  const allowIndex = !noIndex && isIndexingEnabled();
  const alternateLocale = locale === "en" ? OG_LOCALE.id : OG_LOCALE.en;

  return {
    metadataBase: new URL(siteUrl),
    title: { absolute: fullTitle },
    description: resolvedDescription,
    authors: [{ name: siteConfig.ownerName }],
    creator: siteConfig.ownerName,
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale,
      url: pageUrl,
      siteName: siteConfig.name,
      title: fullTitle,
      description: resolvedDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: resolvedDescription,
    },
    icons: {
      icon: "/favicon.ico",
    },
    robots: {
      index: allowIndex,
      follow: allowIndex,
    },
    ...(alternates ? { alternates } : {}),
  };
}

export function buildRootMetadata(locale: Locale): Metadata {
  const home = HOME_METADATA[locale];
  const siteUrl = getSiteUrl();
  const allowIndex = isIndexingEnabled();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: home.title,
      template: `%s | ${siteConfig.name}`,
    },
    description: home.description,
    authors: [{ name: siteConfig.ownerName }],
    creator: siteConfig.ownerName,
    icons: {
      icon: "/favicon.ico",
    },
    robots: {
      index: allowIndex,
      follow: allowIndex,
    },
  };
}
