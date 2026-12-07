import { afterEach, describe, expect, it } from "vitest";

import {
  alternatesFor,
  counterpart,
  localeFromPath,
  normalizePath,
  STATIC_ROUTES,
} from "@/lib/i18n/routes";

describe("i18n route map", () => {
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  afterEach(() => {
    if (originalSiteUrl === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
    }
  });

  it("maps every English static route to its Indonesian counterpart and back", () => {
    for (const pair of Object.values(STATIC_ROUTES)) {
      expect(counterpart(pair.en)).toBe(pair.id);
      expect(counterpart(pair.id)).toBe(pair.en);
      expect(counterpart(pair.en, "id")).toBe(pair.id);
      expect(counterpart(pair.en, "en")).toBe(pair.en);
      expect(counterpart(pair.id, "en")).toBe(pair.en);
      expect(counterpart(pair.id, "id")).toBe(pair.id);
    }
  });

  it("maps shared case study slugs between /work/[slug] and /id/karya/[slug]", () => {
    expect(counterpart("/work/invoice-pipeline")).toBe(
      "/id/karya/invoice-pipeline"
    );
    expect(counterpart("/id/karya/invoice-pipeline")).toBe(
      "/work/invoice-pipeline"
    );
    expect(counterpart("/work/invoice-pipeline", "id")).toBe(
      "/id/karya/invoice-pipeline"
    );
    expect(counterpart("/id/karya/invoice-pipeline", "en")).toBe(
      "/work/invoice-pipeline"
    );
  });

  it("returns null for unknown or retired routes", () => {
    expect(counterpart("/solutions")).toBeNull();
    expect(counterpart("/resources")).toBeNull();
    expect(counterpart("/id/tidak-ada")).toBeNull();
    expect(counterpart("/work/a/b")).toBeNull();
    expect(alternatesFor("/solutions")).toBeNull();
  });

  it("normalizes trailing slashes, query strings, and hashes", () => {
    expect(normalizePath("/approach/")).toBe("/approach");
    expect(normalizePath("/id/pendekatan/?utm_source=test#top")).toBe(
      "/id/pendekatan"
    );
    expect(normalizePath("/")).toBe("/");
    expect(counterpart("/approach/")).toBe("/id/pendekatan");
  });

  it("detects locale from path", () => {
    expect(localeFromPath("/")).toBe("en");
    expect(localeFromPath("/approach")).toBe("en");
    expect(localeFromPath("/id")).toBe("id");
    expect(localeFromPath("/id/pendekatan")).toBe("id");
  });

  it("builds self-referencing canonical and hreflang alternates with x-default on EN", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;

    expect(alternatesFor("/")).toEqual({
      canonical: "https://sollertia.id/",
      languages: {
        en: "https://sollertia.id/",
        id: "https://sollertia.id/id",
        "x-default": "https://sollertia.id/",
      },
    });

    expect(alternatesFor("/id")).toEqual({
      canonical: "https://sollertia.id/id",
      languages: {
        en: "https://sollertia.id/",
        id: "https://sollertia.id/id",
        "x-default": "https://sollertia.id/",
      },
    });

    expect(alternatesFor("/id/pendekatan")).toEqual({
      canonical: "https://sollertia.id/id/pendekatan",
      languages: {
        en: "https://sollertia.id/approach",
        id: "https://sollertia.id/id/pendekatan",
        "x-default": "https://sollertia.id/approach",
      },
    });
  });

  it("uses NEXT_PUBLIC_SITE_URL when configured", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://preview.sollertia.id/";

    expect(alternatesFor("/work")).toEqual({
      canonical: "https://preview.sollertia.id/work",
      languages: {
        en: "https://preview.sollertia.id/work",
        id: "https://preview.sollertia.id/id/karya",
        "x-default": "https://preview.sollertia.id/work",
      },
    });
  });
});
