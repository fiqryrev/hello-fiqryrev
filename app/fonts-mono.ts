import { JetBrains_Mono } from "next/font/google";

/* Separate module so pages without drawings do not bundle or preload monospace. */
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-mono",
  fallback: ["ui-monospace", "monospace"],
});
