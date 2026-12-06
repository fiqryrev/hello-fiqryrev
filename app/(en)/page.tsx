import { buildPageMetadata, HOME_METADATA } from "@/lib/metadata";

const DIRECT_EMAIL = "fiqryrevadiansyah@gmail.com";

export const metadata = buildPageMetadata({
  locale: "en",
  path: "/",
  title: HOME_METADATA.en.title,
  description: HOME_METADATA.en.description,
  isHome: true,
});

export default function EnglishHome() {
  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-container flex-col justify-between px-gutter-mobile py-section-y-mobile md:px-gutter-tablet lg:px-gutter-desktop lg:py-section-y-desktop">
      <section aria-labelledby="holding-heading" className="space-y-6">
        <p className="body-sm font-semibold tracking-wide text-accent">
          Forward-deployed data and AI engineering
        </p>

        <h1 id="holding-heading" className="display-lg text-ink">
          Embedded in your team.{" "}
          <em className="italic text-accent">Shipping to production.</em>
        </h1>

        <p className="body-lg max-w-measure text-body">
          Sollertia is a data and AI practice led by Fiqry Revadiansyah. I work
          inside your team to build data foundations and AI services that run in
          production.
        </p>

        <p className="body-md pt-2 text-body">
          Prefer email? Write to{" "}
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
          Sollertia, led by Fiqry Revadiansyah
        </p>
        <p className="text-body">Incredible Amalgamation</p>
        <p>Forward-deployed data and AI engineering</p>
        <p className="mt-4">
          © 2026 Fiqry Revadiansyah. Sollertia is run by Fiqry Revadiansyah.
        </p>
      </footer>
    </div>
  );
}
