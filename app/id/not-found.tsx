import Link from "next/link";

import { STATIC_ROUTES } from "@/lib/i18n/routes";
import { buildPageMetadata, NOT_FOUND_METADATA } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "id",
  title: NOT_FOUND_METADATA.id.title,
  noIndex: true,
});

export default function IndonesianNotFound() {
  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-container flex-col justify-center px-gutter-mobile py-section-y-mobile md:px-gutter-tablet lg:px-gutter-desktop">
      <div className="max-w-measure space-y-6">
        <h1 className="display-lg text-ink">Halaman ini tidak ada.</h1>
        <p className="body-md text-body">
          Tautannya mungkin sudah tidak berlaku, atau alamatnya salah ketik.
        </p>
        <div className="pt-2">
          <Link
            href={STATIC_ROUTES.home.id}
            className="inline-block rounded-pill bg-accent px-6 py-3 type-label text-on-accent transition-colors duration-150 hover:bg-accent-hover"
          >
            Ke beranda
          </Link>
        </div>
        <p className="body-sm text-body">
          Atau lihat{" "}
          <Link
            href={STATIC_ROUTES.work.id}
            className="text-link underline underline-offset-4 transition-colors duration-150 hover:text-accent-hover"
          >
            Karya
          </Link>
          ,{" "}
          <Link
            href={STATIC_ROUTES.approach.id}
            className="text-link underline underline-offset-4 transition-colors duration-150 hover:text-accent-hover"
          >
            Pendekatan
          </Link>
        </p>
      </div>
    </div>
  );
}
