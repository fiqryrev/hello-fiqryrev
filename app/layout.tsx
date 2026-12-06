import React from "react";
import { Inter } from "next/font/google";

import { cn } from "@/lib/utils";

import "./globals.css";
import { metadata } from "./metadata";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial"],
});

export { metadata };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body
        className={cn(
          inter.className,
          "min-h-[100dvh] m-0 p-0 bg-neutral-950 text-neutral-100 antialiased"
        )}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-40 focus:rounded-sm focus:bg-neutral-100 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-neutral-950 focus:outline-none focus:ring-2 focus:ring-neutral-100 focus:ring-offset-2 focus:ring-offset-neutral-950"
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
