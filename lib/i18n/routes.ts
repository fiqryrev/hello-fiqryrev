import { getSiteUrl, type Locale } from "@/lib/site-config";

export interface RoutePair {
  en: string;
  id: string;
}

export const STATIC_ROUTES = {
  home: { en: "/", id: "/id" },
  approach: { en: "/approach", id: "/id/pendekatan" },
  work: { en: "/work", id: "/id/karya" },
  speaking: { en: "/speaking", id: "/id/bicara" },
  about: { en: "/about", id: "/id/tentang" },
  contact: { en: "/contact", id: "/id/kontak" },
  privacy: { en: "/privacy", id: "/id/privasi" },
} as const satisfies Record<string, RoutePair>;

export type StaticRouteKey = keyof typeof STATIC_ROUTES;

/**
 * Routes currently built and included in the sitemap.
 * Expanded as each page PR lands (PR 9 to PR 15).
 */
export const PUBLISHED_SITEMAP_ROUTES: readonly StaticRouteKey[] = ["home"];

const CASE_PREFIX: Record<Locale, string> = {
  en: "/work/",
  id: "/id/karya/",
};

export function normalizePath(path: string): string {
  const withoutQueryOrHash = path.split(/[?#]/)[0] ?? "/";
  const trimmed = withoutQueryOrHash.trim();

  if (!trimmed || trimmed === "/") {
    return "/";
  }

  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeadingSlash.replace(/\/+$/, "") || "/";
}

export function localeFromPath(path: string): Locale {
  const normalized = normalizePath(path);
  if (normalized === "/id" || normalized.startsWith("/id/")) {
    return "id";
  }
  return "en";
}

function resolveRoutePair(path: string): RoutePair | null {
  const normalized = normalizePath(path);

  for (const pair of Object.values(STATIC_ROUTES)) {
    if (pair.en === normalized || pair.id === normalized) {
      return pair;
    }
  }

  if (normalized.startsWith(CASE_PREFIX.en)) {
    const slug = normalized.slice(CASE_PREFIX.en.length);
    if (slug && !slug.includes("/")) {
      return {
        en: `${CASE_PREFIX.en}${slug}`,
        id: `${CASE_PREFIX.id}${slug}`,
      };
    }
  }

  if (normalized.startsWith(CASE_PREFIX.id)) {
    const slug = normalized.slice(CASE_PREFIX.id.length);
    if (slug && !slug.includes("/")) {
      return {
        en: `${CASE_PREFIX.en}${slug}`,
        id: `${CASE_PREFIX.id}${slug}`,
      };
    }
  }

  return null;
}

export function counterpart(path: string, targetLocale?: Locale): string | null {
  const pair = resolveRoutePair(path);
  if (!pair) {
    return null;
  }

  if (targetLocale) {
    return pair[targetLocale];
  }

  const currentLocale = localeFromPath(path);
  return currentLocale === "en" ? pair.id : pair.en;
}

export function toAbsoluteUrl(path: string): string {
  const normalized = normalizePath(path);
  const baseUrl = getSiteUrl();

  if (normalized === "/") {
    return `${baseUrl}/`;
  }

  return `${baseUrl}${normalized}`;
}

export interface RouteAlternates {
  canonical: string;
  languages: {
    en: string;
    id: string;
    "x-default": string;
  };
}

export function alternatesFor(path: string): RouteAlternates | null {
  const pair = resolveRoutePair(path);
  if (!pair) {
    return null;
  }

  const currentLocale = localeFromPath(path);
  const enUrl = toAbsoluteUrl(pair.en);
  const idUrl = toAbsoluteUrl(pair.id);

  return {
    canonical: currentLocale === "en" ? enUrl : idUrl,
    languages: {
      en: enUrl,
      id: idUrl,
      "x-default": enUrl,
    },
  };
}
