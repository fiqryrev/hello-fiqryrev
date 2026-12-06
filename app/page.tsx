const DIRECT_EMAIL = "fiqryrevadiansyah@gmail.com";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-3xl flex-col justify-between px-5 py-16 md:px-8 lg:py-24">
      <section aria-labelledby="holding-heading" className="space-y-6">
        <p className="text-sm font-semibold tracking-wide text-neutral-300">
          Forward-deployed data and AI engineering
        </p>

        <h1
          id="holding-heading"
          className="text-balance text-4xl font-normal tracking-tight text-neutral-100 md:text-5xl"
        >
          Embedded in your team.{" "}
          <em className="italic">Shipping to production.</em>
        </h1>

        <p className="max-w-2xl text-base leading-7 text-neutral-300 md:text-lg md:leading-8">
          Sollertia is a data and AI practice led by Fiqry Revadiansyah. I work
          inside your team to build data foundations and AI services that run in
          production.
        </p>

        <p className="pt-2 text-base leading-7 text-neutral-200">
          Prefer email? Write to{" "}
          <a
            href={`mailto:${DIRECT_EMAIL}`}
            className="underline underline-offset-4 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-100 focus-visible:ring-offset-4 focus-visible:ring-offset-neutral-950"
          >
            {DIRECT_EMAIL}
          </a>
          .
        </p>
      </section>

      <footer className="mt-16 border-t border-neutral-800 pt-8 text-sm leading-6 text-neutral-400">
        <p className="font-medium text-neutral-200">
          Sollertia, led by Fiqry Revadiansyah
        </p>
        <p className="text-neutral-300">Incredible Amalgamation</p>
        <p>Forward-deployed data and AI engineering</p>
        <p className="mt-4">
          © 2026 Fiqry Revadiansyah. Sollertia is run by Fiqry Revadiansyah.
        </p>
      </footer>
    </div>
  );
}
