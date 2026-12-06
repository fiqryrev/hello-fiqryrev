import React from "react";

import { cn } from "@/lib/utils";

import { instrumentSerif, manrope } from "./fonts";
import "./globals.css";
import { metadata } from "./metadata";

export { metadata };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn("h-full", instrumentSerif.variable, manrope.variable)}
    >
      <body className="min-h-[100dvh] m-0 p-0 bg-canvas font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-40 focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:type-label focus:text-on-accent"
        >
          Skip to content
        </a>
        <main id="main-content" className="w-full">
          {children}
        </main>
      </body>
    </html>
  );
}
