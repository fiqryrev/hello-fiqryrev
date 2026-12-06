"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function IndonesianError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-canvas px-gutter-mobile md:px-gutter-tablet">
      <div className="max-w-md text-center">
        <h2 className="heading-md mb-4 text-ink">Terjadi kesalahan</h2>
        <p className="body-md mb-8 text-body">
          Terjadi kesalahan yang tidak terduga. Silakan coba lagi.
        </p>
        <button
          type="button"
          onClick={reset}
          className="rounded-pill bg-accent px-6 py-3 type-label text-on-accent transition-colors duration-150 hover:bg-accent-hover"
        >
          Coba lagi
        </button>
      </div>
    </div>
  );
}
