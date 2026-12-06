import Link from "next/link";

import { STATIC_ROUTES } from "@/lib/i18n/routes";
import { buildPageMetadata, NOT_FOUND_METADATA } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  title: NOT_FOUND_METADATA.en.title,
  noIndex: true,
});

export default function EnglishNotFound() {
  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-container flex-col justify-center px-gutter-mobile py-section-y-mobile md:px-gutter-tablet lg:px-gutter-desktop">
      <div className="max-w-measure space-y-6">
        <h1 className="display-lg text-ink">This page does not exist.</h1>
        <p className="body-md text-body">
          The link may be out of date, or the address may have a typo.
        </p>
        <div className="pt-2">
          <Link
            href={STATIC_ROUTES.home.en}
            className="inline-block rounded-pill bg-accent px-6 py-3 type-label text-on-accent transition-colors duration-150 hover:bg-accent-hover"
          >
            Go to the home page
          </Link>
        </div>
        <p className="body-sm text-body">
          Or look at{" "}
          <Link
            href={STATIC_ROUTES.work.en}
            className="text-link underline underline-offset-4 transition-colors duration-150 hover:text-accent-hover"
          >
            Work
          </Link>
          ,{" "}
          <Link
            href={STATIC_ROUTES.approach.en}
            className="text-link underline underline-offset-4 transition-colors duration-150 hover:text-accent-hover"
          >
            Approach
          </Link>
        </p>
      </div>
    </div>
  );
}
