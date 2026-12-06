import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "!./components/**/_archive/**",
    "!./app/**/_archive/**",
  ],
  theme: {
    borderRadius: {
      none: "0px",
      sm: "8px",
      lg: "16px",
      pill: "999px",
    },
    boxShadow: {
      none: "none",
    },
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        canvas: "hsl(var(--canvas))",
        surface: "hsl(var(--surface))",
        "surface-raised": "hsl(var(--surface-raised))",
        ink: "hsl(var(--ink))",
        body: "hsl(var(--body))",
        mute: "hsl(var(--mute))",
        "accent-hover": "hsl(var(--accent-hover))",
        "on-accent": "hsl(var(--on-accent))",
        link: "hsl(var(--link))",
        "grid-line": "hsl(var(--grid-line))",
        hairline: "hsl(var(--hairline))",
        "hairline-strong": "hsl(var(--hairline-strong))",
        focus: "hsl(var(--focus))",
        success: "hsl(var(--success))",
        warning: "hsl(var(--warning))",
        error: "hsl(var(--error))",
        "selection-bg": "hsl(var(--selection-bg))",
        "selection-fg": "hsl(var(--selection-fg))",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        container: "1280px",
        measure: "65ch",
      },
      spacing: {
        "section-y-desktop": "112px",
        "section-y-mobile": "64px",
        "gutter-desktop": "48px",
        "gutter-tablet": "32px",
        "gutter-mobile": "20px",
        "nav-height-desktop": "72px",
        "nav-height-mobile": "64px",
      },
    },
  },
  plugins: [],
};

export default config;
