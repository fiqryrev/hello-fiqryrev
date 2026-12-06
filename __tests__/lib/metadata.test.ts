import { afterEach, describe, expect, it } from "vitest";

import {
  buildPageMetadata,
  buildRootMetadata,
  formatPageTitle,
  HOME_METADATA,
} from "@/lib/metadata";

describe("metadata builder", () => {
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const originalIndexing = process.env.SITE_INDEXING;

  afterEach(() => {
    if (originalSiteUrl === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
    }

    if (originalIndexing === undefined) {
      delete process.env.SITE_INDEXING;
    } else {
      process.env.SITE_INDEXING = originalIndexing;
    }
  });

  it("formats inner page titles with the Sollertia suffix", () => {
    expect(formatPageTitle("Approach")).toBe("Approach | Sollertia");
    expect(formatPageTitle("Pendekatan")).toBe("Pendekatan | Sollertia");
  });

  it("builds EN home metadata with canonical, hreflang, OG, and noindex by default", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.SITE_INDEXING;

    const meta = buildPageMetadata({
      locale: "en",
      path: "/",
      title: HOME_METADATA.en.title,
      description: HOME_METADATA.en.description,
      isHome: true,
    });

    expect(meta.title).toEqual({
      absolute: "Sollertia | Data & AI Consultant | Fiqry Revadiansyah",
    });
    expect(meta.description).toBe(HOME_METADATA.en.description);
    expect(meta.robots).toEqual({ index: false, follow: false });
    expect(meta.alternates).toEqual({
      canonical: "https://sollertia.id/",
      languages: {
        en: "https://sollertia.id/",
        id: "https://sollertia.id/id",
        "x-default": "https://sollertia.id/",
      },
    });
    expect(meta.openGraph).toMatchObject({
      locale: "en_US",
      alternateLocale: "id_ID",
      url: "https://sollertia.id/",
      siteName: "Sollertia",
    });
  });

  it("builds ID home metadata with id_ID locale and self canonical", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.SITE_INDEXING;

    const meta = buildPageMetadata({
      locale: "id",
      path: "/id",
      title: HOME_METADATA.id.title,
      description: HOME_METADATA.id.description,
      isHome: true,
    });

    expect(meta.title).toEqual({ absolute: HOME_METADATA.id.title });
    expect(meta.alternates).toEqual({
      canonical: "https://sollertia.id/id",
      languages: {
        en: "https://sollertia.id/",
        id: "https://sollertia.id/id",
        "x-default": "https://sollertia.id/",
      },
    });
    expect(meta.openGraph).toMatchObject({
      locale: "id_ID",
      alternateLocale: "en_US",
      url: "https://sollertia.id/id",
    });
  });

  it("enables indexing when SITE_INDEXING is true unless noIndex is set", () => {
    process.env.SITE_INDEXING = "true";

    const indexable = buildPageMetadata({
      locale: "en",
      path: "/approach",
      title: "Approach",
    });
    expect(indexable.robots).toEqual({ index: true, follow: true });
    expect(indexable.title).toEqual({ absolute: "Approach | Sollertia" });

    const notFoundMeta = buildPageMetadata({
      locale: "en",
      title: "Page not found",
      noIndex: true,
    });
    expect(notFoundMeta.robots).toEqual({ index: false, follow: false });
    expect(notFoundMeta.alternates).toBeUndefined();
  });

  it("builds root metadata with template and respects SITE_INDEXING", () => {
    delete process.env.SITE_INDEXING;
    const rootOff = buildRootMetadata("en");
    expect(rootOff.robots).toEqual({ index: false, follow: false });
    expect(rootOff.title).toEqual({
      default: HOME_METADATA.en.title,
      template: "%s | Sollertia",
    });

    process.env.SITE_INDEXING = "true";
    const rootOn = buildRootMetadata("id");
    expect(rootOn.robots).toEqual({ index: true, follow: true });
  });
});
