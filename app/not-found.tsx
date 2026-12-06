import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-canvas px-gutter-mobile md:px-gutter-tablet">
      <div className="max-w-md text-center">
        <h2 className="display-xl mb-4 text-ink">404</h2>
        <p className="heading-md mb-4 text-ink">Page not found</p>
        <p className="body-md mb-8 text-body">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block rounded-pill bg-accent px-6 py-3 type-label text-on-accent transition-colors duration-150 hover:bg-accent-hover"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
