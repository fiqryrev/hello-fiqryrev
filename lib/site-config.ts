export const locales = ["en", "id"] as const;

export type Locale = (typeof locales)[number];

const DEFAULT_SITE_URL = "https://sollertia.id";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) {
    return DEFAULT_SITE_URL;
  }

  return configured.replace(/\/+$/, "");
}

export function isIndexingEnabled(): boolean {
  return process.env.SITE_INDEXING === "true";
}

export const siteConfig = {
  name: "Sollertia",
  ownerName: "Fiqry Revadiansyah",
  defaultLocale: "en" as Locale,
  locales,
  defaultUrl: DEFAULT_SITE_URL,
  get url(): string {
    return getSiteUrl();
  },
} as const;
