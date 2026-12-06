import { buildPageMetadata, HOME_METADATA } from "@/lib/metadata";

const DIRECT_EMAIL = "fiqryrevadiansyah@gmail.com";

export const metadata = buildPageMetadata({
  locale: "id",
  path: "/id",
  title: HOME_METADATA.id.title,
  description: HOME_METADATA.id.description,
  isHome: true,
});

export default function IndonesianHome() {
  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-container flex-col justify-between px-gutter-mobile py-section-y-mobile md:px-gutter-tablet lg:px-gutter-desktop lg:py-section-y-desktop">
      <section aria-labelledby="holding-heading" className="space-y-6">
        <p className="body-sm font-semibold tracking-wide text-accent">
          Rekayasa data dan AI yang turun langsung ke tim Anda
        </p>

        <h1 id="holding-heading" className="display-lg text-ink">
          Bekerja di dalam tim Anda.{" "}
          <em className="italic text-accent">Sampai ke produksi.</em>
        </h1>

        <p className="body-lg max-w-measure text-body">
          Sollertia adalah praktik data dan AI yang dipimpin Fiqry Revadiansyah.
          Saya bekerja di dalam tim Anda untuk membangun fondasi data dan
          layanan AI yang berjalan di produksi.
        </p>

        <p className="body-md pt-2 text-body">
          Lebih suka email? Kirim ke{" "}
          <a
            href={`mailto:${DIRECT_EMAIL}`}
            className="rounded-sm text-link underline underline-offset-4 transition-colors duration-150 hover:text-accent-hover"
          >
            {DIRECT_EMAIL}
          </a>
          .
        </p>
      </section>

      <footer className="mt-16 border-t border-hairline pt-8 body-sm text-mute">
        <p className="font-semibold text-ink">
          Sollertia, bersama Fiqry Revadiansyah
        </p>
        <p className="text-body">Incredible Amalgamation</p>
        <p>Rekayasa data dan AI yang turun langsung ke tim Anda</p>
        <p className="mt-4">
          © 2026 Fiqry Revadiansyah. Sollertia dijalankan oleh Fiqry
          Revadiansyah.
        </p>
      </footer>
    </div>
  );
}
