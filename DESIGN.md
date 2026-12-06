---
version: 1
name: sollertia-design-system
status: approved by the owner on 6 December 2026
description: >
  Sollertia is a forward-deployed data and AI practice. The surface reads as an architect's
  working drawing: a deep navy blueprint sheet, ivory ink, thin measured lines, one camel accent, and generous
  empty space. Headlines are set in a serif to honour the Latin name; everything else is a
  quiet sans. The single decorative system is original vector line art built on the double L
  of the wordmark, drawn like a dimensioned construction drawing. Dark theme only. No
  gradients, no glass, no glow.

colors:
  canvas: "#0C1424"          # page background, blueprint navy
  surface: "#131C30"         # forms, menus, reading panels
  surface-raised: "#1D2A45"  # selected or hovered interactive surfaces
  ink: "#F3EEE3"             # primary text, ivory
  body: "#BFC4CE"            # secondary text
  mute: "#8E97A8"            # captions, drawing annotations
  accent: "#C9A26B"          # camel. Exactly one accent. Locked site-wide.
  accent-hover: "#D6B584"
  on-accent: "#14110B"       # text on an accent fill
  link: "#C9A26B"
  grid-line: "#1B2740"       # drafting grid behind artwork. Decorative only.
  hairline: "#26324A"        # 1px rules and separators. Decorative only.
  hairline-strong: "#7F8AA0" # input and control borders
  focus: "#C9A26B"
  success: "#8FD6A8"
  warning: "#F0A868"
  error: "#F2959E"
  selection-bg: "#C9A26B"
  selection-fg: "#14110B"

typography:
  display-xl: { fontFamily: "Instrument Serif, Georgia, serif", fontSize: 76px, fontWeight: 400, lineHeight: 80px, letterSpacing: -0.76px }
  display-lg: { fontFamily: "Instrument Serif, Georgia, serif", fontSize: 48px, fontWeight: 400, lineHeight: 54px, letterSpacing: -0.48px }
  heading-md: { fontFamily: "Instrument Serif, Georgia, serif", fontSize: 30px, fontWeight: 400, lineHeight: 36px, letterSpacing: 0px }
  body-lg:    { fontFamily: "Manrope, system-ui, sans-serif", fontSize: 18px, fontWeight: 400, lineHeight: 29px, letterSpacing: 0px }
  body-md:    { fontFamily: "Manrope, system-ui, sans-serif", fontSize: 16px, fontWeight: 400, lineHeight: 26px, letterSpacing: 0px }
  body-sm:    { fontFamily: "Manrope, system-ui, sans-serif", fontSize: 14px, fontWeight: 400, lineHeight: 22px, letterSpacing: 0px }
  label:      { fontFamily: "Manrope, system-ui, sans-serif", fontSize: 14px, fontWeight: 600, lineHeight: 22px, letterSpacing: 0px }
  mono-sm:    { fontFamily: "JetBrains Mono, ui-monospace, monospace", fontSize: 11px, fontWeight: 400, lineHeight: 16px, letterSpacing: 0px }

spacing:
  unit: 4px
  section-y-desktop: 112px
  section-y-mobile: 64px
  container-max: 1280px
  gutter-desktop: 48px
  gutter-tablet: 32px
  gutter-mobile: 20px
  nav-height-desktop: 72px
  nav-height-mobile: 64px

radius:
  none: 0px
  sm: 8px
  lg: 16px
  pill: 999px

elevation:
  flat: none
---

Sollertia's design tokens: the source of truth for colour, type, spacing, radius, and depth on the website.

## Overview

The site sells one thing: a senior engineer who works inside the client's team and ships to production. The design thesis is **a working drawing, not a brochure**. The dominant material is a navy blueprint sheet with fine ruled lines, written on in ivory. The single decorative system is line art built on the double L of "Sollertia".

Strategy and copy live in `development_plan/Website_Revamp_and_Rebrand_Strategy_v5.md`. That folder is gitignored and kept only on the owner's machine. This file outranks the design-taste skill's suggestions and any bundled brand file.

Dials: `DESIGN_VARIANCE 6`, `MOTION_INTENSITY 3`, `VISUAL_DENSITY 3`.

## Colors

One theme, dark. There is no light mode. The palette is navy, ivory, and camel: the ground and secondary greys are navy-tinted, ivory is the ink, and camel is the one accent. The owner chose this set on 6 December 2026 for an elegant, understated tone. It replaced an earlier indigo and violet draft.

**Where the accent may appear:** the primary CTA fill, text links, the focus ring, one emphasized phrase in a headline, the eyebrow, and the single arc in the artwork. Nowhere else.

**Status colours** (`success`, `warning`, `error`) are functional only: form validation and system messages. They never decorate.

Contrast ratios, computed with the WCAG 2 formula on 6 December 2026:

| Foreground | on canvas | on surface | on surface-raised | Allowed for |
|---|---|---|---|---|
| ink | 15.90 | 14.68 | 12.35 | All text |
| body | 10.52 | 9.71 | 8.17 | All text |
| mute | 6.26 | 5.78 | 4.86 | All text |
| accent | 7.77 | 7.17 | 6.03 | Links, eyebrow, emphasized words |
| accent-hover | 9.47 | 8.74 | 7.35 | Link hover |
| error | 8.38 | 7.74 | 6.51 | Error text |
| success | 10.82 | 9.99 | 8.41 | Success text |
| warning | 9.21 | 8.50 | 7.15 | Warning text |
| hairline-strong | 5.30 | 4.89 | 4.11 | Control borders (3:1 floor) |
| hairline | 1.43 | 1.32 | 1.11 | Decoration only. Never the only cue |
| grid-line | 1.24 | 1.14 | 1.04 | Decoration only |

`on-accent` on `accent` is 7.95, and on `accent-hover` 9.69.

Floor: 4.5:1 for body text, 3:1 for large text and control borders.

### Mapping to the repository's CSS variables

The repo uses shadcn-style HSL variables in `app/globals.css`. Map as below. Hex values above are authoritative; HSL values are rounded.

| CSS variable | Token | HSL |
|---|---|---|
| `--background` | canvas | `220 50% 9%` |
| `--foreground` | ink | `41 40% 92%` |
| `--card`, `--popover` | surface | `221 43% 13%` |
| `--card-foreground`, `--popover-foreground` | ink | `41 40% 92%` |
| `--secondary`, `--muted` | surface-raised | `220 41% 19%` |
| `--secondary-foreground` | ink | `41 40% 92%` |
| `--muted-foreground` | body | `220 13% 78%` |
| `--primary`, `--accent`, `--ring` | accent | `35 47% 60%` |
| `--primary-foreground`, `--accent-foreground` | on-accent | `40 29% 6%` |
| `--border` | hairline | `220 32% 22%` |
| `--input` | hairline-strong | `220 15% 56%` |
| `--destructive` | error | `354 78% 77%` |
| `--destructive-foreground` | on-accent | `40 29% 6%` |

Add new variables for `mute`, `accent-hover`, `grid-line`, `success`, and `warning`. Remove the unused `--color-1` to `--color-5` rainbow variables and the `--chart-*` set when the old sections are archived.

## Typography

| Role | Family | Used for |
|---|---|---|
| Display | Instrument Serif, weight 400 | Wordmark, H1, section headings, large proof figures |
| Text | Manrope, weights 400 and 600 | Body, navigation, buttons, forms |
| Annotation | JetBrains Mono, weight 400 | Labels inside artwork only |

- Families were approved by the owner on 6 December 2026. Changing a family means changing it here first.
- Load the annotation face only on pages that carry a drawing.
- Load with `next/font`. Never a `<link>` to Google Fonts. The current `Inter` import in `app/layout.tsx` is replaced.
- The annotation face belongs to the drawings. It is not a third text style for content.
- Italic serif is allowed for one emphasized phrase per headline, in the accent colour.

Responsive ramp. Step at breakpoints, per repository rules. No `clamp()` or viewport units.

| Token | Mobile | Tablet (`md`) | Desktop (`lg`) |
|---|---|---|---|
| display-xl | 44 / 48 px | 60 / 64 px | 76 / 80 px |
| display-lg | 32 / 38 px | 40 / 46 px | 48 / 54 px |
| heading-md | 26 / 32 px | 28 / 34 px | 30 / 36 px |
| body-lg | 16 / 26 px | 18 / 29 px | 18 / 29 px |

- Body measure: about 65 characters.
- Headings use `text-wrap: balance`.
- Figures in the proof row use `tabular-nums`.
- Indonesian strings run longer than English. Every heading and button must fit in both.

## Layout

- Container: 1280 px maximum, centred. Artwork may bleed past it.
- Gutters: 48 px desktop, 32 px tablet, 20 px mobile.
- Section rhythm: 112 px desktop, 64 px mobile. All spacing sits on a 4 px base.
- CSS Grid for page composition. One column below `md`. No fixed full-screen heights.
- Every page wrapper clears the fixed header.

Layout families. Use at least four on the homepage and never repeat one three times in a row.

| Family | Description | Used by |
|---|---|---|
| Split hero | Text left, drawing right, about 55 / 45 | Hero |
| Entry | A dictionary-style definition in a narrow column | Definition block |
| Ruled row | Three figures on one line under a thin rule | Proof row |
| Dimensioned sequence | Steps placed along one measured line with end ticks | How I work |
| Feature and aside | One large case beside one small case | Selected work |
| Plain column | A single reading column | About, closing |

## Elevation & Depth

Flat. No shadows, no blur, no glow. Depth comes from three things only: a background step (`canvas` to `surface` to `surface-raised`), a 1 px hairline, and spacing.

Z-index tiers: content 0, navigation 20, menu backdrop 30, menu or dialog 40.

## Shapes

One radius system, by role:

| Radius | Applies to |
|---|---|
| `pill` 999 px | Buttons |
| `sm` 8 px | Inputs, selects, menu panels |
| `lg` 16 px | Bounded media and case images |
| `none` 0 px | Full-bleed sections, rules, artwork |

- Borders are 1 px. Artwork strokes are 2 px for the primary lines and 1 to 1.5 px for dimensions and the arc.
- Hairlines separate sections and sit above the proof row. They are never the only way to tell two things apart.

## Artwork

The one memorable element.

- Two parallel strokes that turn a corner together, in `ink`. This is the double L.
- One arc swung from the corner, in `accent`, ending in a small filled point.
- Dimension lines with end ticks, in `mute`.
- A drafting grid behind, in `grid-line`.
- Short annotations in the annotation face, for example "sollus + ars".

Rules: original inline SVG, static, one descriptive accessible label per drawing. The same geometry is the logo symbol and the favicon. Case studies may carry one small drawing in this style. No stock images, no 3D scenes, no particles.

## Components

| Component | Default | Hover | Focus-visible | Other states |
|---|---|---|---|---|
| Button, primary | `accent` fill, `on-accent` label, pill, 12 px by 22 px padding, `label` type | `accent-hover` fill | 2 px `focus` ring, 3 px offset | Disabled: `surface-raised` fill, `mute` label. Loading: label stays, spinner beside it |
| Button, secondary | Transparent, 1 px `hairline-strong` border, `ink` label, pill | `surface-raised` fill | Same ring | Disabled: `mute` label |
| Link | `accent`, underlined in body copy | `accent-hover` | Same ring | Navigation links are `body`, turning `ink` on hover and when current |
| Input, textarea, select | `surface` fill, 1 px `hairline-strong` border, `ink` text, 8 px radius, visible label above | Border `ink` | Same ring | Error: `error` border and message with an icon. Placeholder: `mute` |
| Navigation | Full width, `canvas` fill, wordmark left, four links, one primary CTA, language toggle | | | Mobile: a menu button opening a `surface` panel |
| Case preview | Image at `lg` radius, title and summary below the image, no badges | Title turns `accent` | Ring on the whole link | |
| Proof figure | `heading-md` figure in `ink`, `body-sm` label in `body` | | | Always paired with its label |
| Footer | `canvas`, top hairline, lockup, legal line, links in `body` | | | |
| Form message | `body-sm`, with `success` or `error` text and an icon | | | Announced to assistive technology |

Touch targets are at least 44 px. Motion is limited to 120 to 180 ms transitions on colour and opacity, and is removed under `prefers-reduced-motion`.

## Do's and Don'ts

**Do**

- Use the accent for the primary CTA, links, focus, the eyebrow, one headline phrase, and the artwork arc.
- Keep one CTA label per language: "Start a conversation" and "Mulai diskusi".
- Pair every figure with its label and a basis in the evidence register.
- Use token names in classes after registering them in `globals.css` and `tailwind.config.ts`.
- Keep the page working before the owner's portrait arrives.

**Don't**

- Don't use gradients, glassmorphism, `backdrop-blur`, glow, or shadows.
- Don't add a second accent, including violet or the old blue, purple, and pink gradient.
- Don't use `warning` as decoration. It sits close to the camel accent and must appear only in system messages.
- Don't use arbitrary hex classes such as `bg-[#0C1424]`.
- Don't set body copy in the serif or the monospace face.
- Don't use more than two eyebrows on the homepage, or three equal cards for the engagement steps.
- Don't put an em dash in any visible string.
- Don't wrap a CTA label to two lines at desktop width.
- Don't use the `animate-ping` status dot. It belongs to the retired theme.
