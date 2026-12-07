import React from "react";

import { instrumentSerif, manrope } from "@/app/fonts";
import "@/app/globals.css";
import { buildRootMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = buildRootMetadata("id");

export default function IndonesianRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={cn("h-full", instrumentSerif.variable, manrope.variable)}
    >
      <body className="min-h-[100dvh] m-0 p-0 bg-canvas font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-40 focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:type-label focus:text-on-accent"
        >
          Langsung ke konten
        </a>
        <main id="main-content" className="w-full">
          {children}
        </main>
      </body>
    </html>
  );
}
