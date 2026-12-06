import type { MetadataRoute } from "next";

import {
  alternatesFor,
  PUBLISHED_SITEMAP_ROUTES,
  STATIC_ROUTES,
  toAbsoluteUrl,
} from "@/lib/i18n/routes";
import { locales } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const key of PUBLISHED_SITEMAP_ROUTES) {
    const pair = STATIC_ROUTES[key];
    const alternates = alternatesFor(pair.en);

    for (const locale of locales) {
      const path = pair[locale];
      entries.push({
        url: toAbsoluteUrl(path),
        lastModified,
        changeFrequency: key === "home" ? "weekly" : "monthly",
        priority: key === "home" ? 1.0 : 0.8,
        ...(alternates ? { alternates: { languages: alternates.languages } } : {}),
      });
    }
  }

  return entries;
}
