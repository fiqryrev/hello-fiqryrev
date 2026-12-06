# AGENTS.md

Single source of truth for repository rules across all coding agents.
Read natively by Codex, Cursor, Copilot CLI, and Antigravity at session start.
Claude Code loads it through `@AGENTS.md` in root `CLAUDE.md`.
Gemini CLI loads it through `.gemini/settings.json` (`context.fileName`).
Never duplicate rules or harness settings in another file.

## Project Context

You are the technical lead for this repository, the website for **Sollertia**, a forward-deployed data and AI practice led by Fiqry Revadiansyah (being rebuilt from the legacy portfolio). The strategy and rebuild plans live in `development_plan/`, which is gitignored and kept only on the owner's machine. If it is missing from your checkout, ask the owner for it. Never commit that folder.

The stack is Next.js 16 (App Router, Turbopack) + React 19 + TypeScript + Tailwind CSS + shadcn/ui, deployed on Vercel via GitHub connector. Vitest is configured for tests and GitHub Actions runs CI (`.github/workflows/ci.yml`). The site is dark-themed; there is no light mode and there never will be.

Do not add new uses of Framer Motion, react-spring, tsparticles, or Spline; they are scheduled for removal in PR 3. When you encounter legacy violations, flag them but do not propagate the pattern.

## Agent skills in this repo

Committed skills live in `.agents/skills/` (discovered natively by Codex, Cursor, Copilot CLI, Gemini CLI, and Antigravity). Claude Code sees them through `.claude/skills/`, which `scripts/install-agent-skills.sh` keeps in sync.

| Skill | Path | Applies to |
|---|---|---|
| `design-taste` | `.agents/skills/design-taste/SKILL.md` | Any work on how an interface looks or behaves |
| `frontend-tailwind-best-practices` | `.agents/skills/frontend-tailwind-best-practices/SKILL.md` | Tailwind CSS component styling and layout |
| `worktree-pr-harness` | `.agents/skills/worktree-pr-harness/SKILL.md` | Guarded planning, implementation, validation, and GitHub PR lifecycle in an isolated worktree |
| `commit` | `.agents/skills/commit/SKILL.md` | Creating conventional commits after validation checks |
| `pr` | `.agents/skills/pr/SKILL.md` | Opening a GitHub pull request with test plan and checklist |
| `pre-commit` | `.agents/skills/pre-commit/SKILL.md` | Running local quality and security checks before committing |

Use `worktree-pr-harness` for repository changes that need a versioned plan, a dedicated worktree, explicit mutation approvals, or repeatable GitHub PR revisions and cleanup. Its primary invocation is `$worktree-pr-harness <goal>`; the recovery and audit interface is `npm run pr:harness -- ...`. All harness settings (runner, base branch, remote, per-phase models, reasoning effort, and sandbox) live exclusively in `.agents/skills/worktree-pr-harness/config.json`.

## design-taste: when to load it

Read `.agents/skills/design-taste/SKILL.md` **before writing or editing any of the following**, without waiting to be asked:

- Any file under a UI path: `.tsx`, `.jsx`, `.vue`, `.svelte`, `.css`, `.html`
- Any landing page, marketing page, portfolio, hero, pricing table, or email template
- Any restyle, redesign, or "make this look better" request
- Any request that names a reference brand ("Linear-style", "Vercel-clean", "like Stripe")
- Any accessibility, focus-state, form, motion, or Core Web Vitals audit

Do not load it for backend work, data pipelines, SQL, dbt models, Airflow DAGs, notebooks, or CLI tooling. It has no bearing on those and burns context.

The skill is a router. Read its `SKILL.md` first and follow its own pointers into `references/`. Do not bulk-read the `references/` directory; the brand token files under `references/design-md/` are 25-45 KB each and at most two belong in context per task.

## Project design tokens

Root `DESIGN.md` is the source of truth for colors, type scale, spacing, radii, and elevation. It outranks anything `design-taste` suggests and outranks any bundled brand file. Do not introduce a parallel palette.

## Non-negotiable output rules

These hold for every agent on every UI change in this repo:

1. No em-dash characters in any user-visible string.
2. One accent color, one neutral temperature, one radius system, one theme per page.
3. WCAG AA contrast on all text, including CTA labels, placeholders, and focus rings.
4. Visible focus on every interactive element. Never `outline: none` without a replacement.
5. `prefers-reduced-motion` honored for anything that animates.
6. No placeholder identities in committed code: no "Jane Doe", no "Acme Inc", no lorem.
7. Verify a package exists in `package.json` before importing it.

Run the `design-taste` review gate before opening a PR that touches UI.

## Commands

```bash
npm run dev                     # Start Next.js dev server (localhost:3000)
npm run lint                    # ESLint (next/core-web-vitals + next/typescript, zero warnings)
npm run type-check              # TypeScript type checking (tsc --noEmit)
npm run test                    # Vitest test suite
npm run build                   # Production build (quality gate)
npm start                       # Start production server
./scripts/check-agent-config.sh # Verify agent rules, skill bridges, and harness config
```

## Architecture Rules

Render flow (legacy structure until rebuild PRs land): `app/layout.tsx (Header + Footer) -> app/page.tsx (numbered sections) -> app/components/0-5*.tsx`

Follow these rules. They are not suggestions.

1. **App Router only.** No Pages Router patterns (`getStaticProps`, `getServerSideProps`, `_app.tsx`, `_document.tsx`). All routes live under `app/`.
2. **`"use client"` is intentional, not default.** Only add the directive to components that require `useState`, `useEffect`, `useRef`, event handlers, or browser APIs. Server components are the default. Never add `"use client"` preemptively.
3. **Home page components (legacy) are numbered.** Existing files in `app/components/` use `{N}-{PascalCaseName}.tsx`. Never renumber existing legacy components without updating `app/page.tsx`.
4. **UI components live in dedicated directories.**
   - `components/ui/` for shared UI primitives and widgets (buttons, cards, selectors)
   - `components/magicui/` for legacy custom animation components (do not add new ones)
   Never put page-specific or section-specific components in `components/ui/`.
5. **`cn()` for all class merging.** Import from `@/lib/utils`. This wraps `clsx` + `tailwind-merge` to prevent class conflicts. External `className` prop always goes **last** so consumers can override base styles.
   ```tsx
   // CORRECT: external className last for override priority
   className={cn(
     "rounded-xl border",
     isActive && "bg-white/10",
     className
   )}

   // WRONG: template literal or raw clsx without twMerge
   className={`rounded-xl border ${isActive ? "bg-white/10" : ""}`}
   ```
6. **`React.forwardRef` + `displayName` on shared components.** Every component in `components/ui/` must:
   - Use `React.forwardRef` for DOM ref forwarding
   - Set `ComponentName.displayName = "ComponentName"` for DevTools and error messages
   - Accept a `className` prop and merge it via `cn()`
7. **Hydration safety via `isMounted` guard.** Client components that render browser-only content (scroll position, window dimensions, `document` references) must guard initial render:
   ```tsx
   const [isMounted, setIsMounted] = useState(false);
   useEffect(() => setIsMounted(true), []);
   if (!isMounted) return null;
   ```
8. **Path alias `@/` for all imports.** Configured in `tsconfig.json` as `@/* -> ./*`. Never use relative imports that traverse more than one parent (`../../`).
9. **Secrets and endpoints belong in environment variables.** Never hardcode API URLs, API keys, or service credentials in source code. Use `process.env.NEXT_PUBLIC_*` for client-side values and `process.env.*` for server-only values. Document every required variable in `.env.example`.
10. **Images use `next/image`.** Always use the Next.js `<Image>` component, never raw `<img>`. Always provide meaningful `alt` text (not "image" or "logo").
11. **Dark theme is the only theme, and root `DESIGN.md` defines it.** The design system is blueprint navy canvas, ivory text, one camel accent, serif display type, and flat surfaces. Root `DESIGN.md` is the source of truth for every colour, type, spacing, and radius value. Read it before any UI change.
    - Do not introduce light theme CSS variables, `dark:` prefixed classes, or theme toggle components.
    - **Forbidden:** gradients (including the old blue, purple, and pink gradient), glassmorphism, `backdrop-blur`, glow, shadows, a second accent colour, and the `animate-ping` status dot.
    - **Layout conventions:** Every page wrapper must clear the fixed header (72px desktop, 64px mobile). Container, gutters, and section spacing come from `DESIGN.md`, on a 4px base. Depth comes from a background step, a 1px hairline, or spacing, never from a shadow.
    - **Legacy note:** Components written before the rebuild still use the old black, gradient, and glass theme. Do not copy their styling. Archive them per rule 12 as each section is replaced.
12. **Deprecated code goes to `_archive/`.** When refactoring or replacing components, move the old version to the nearest `_archive/` directory (e.g. `app/components/_archive/`). Never silently delete working components. Archive first, purge in a separate cleanup commit.

## Code Style

TypeScript strict mode is enabled in `tsconfig.json`. Respect it.

- **No `any` types.** If truly unavoidable, annotate with `// eslint-disable-next-line @typescript-eslint/no-explicit-any` and add a comment explaining why.
- **Always `const`, only `let` when reassignment is required.** `prefer-const` is enforced by ESLint.
- **Prefix intentionally unused variables with `_`.** ESLint `no-unused-vars` uses `argsIgnorePattern: "^_"`.
- **`interface` for component props, `type` for unions and intersections.**
- **Default exports for pages and layouts** (`page.tsx`, `layout.tsx`). **Named exports for everything else** (utilities, services, shared components).
- **Import order** with blank lines between groups:
  1. React and Next.js (`react`, `next/*`)
  2. Third-party packages
  3. Path-aliased project imports (`@/components/...`, `@/lib/...`)
  4. Relative imports (same directory only)
- **Tailwind class ordering** within `className`: layout -> sizing -> spacing -> typography -> colors -> borders -> effects -> animations. When classes are conditional, use `cn()`.
- **Prefer `gap-*` on parents over margins on children.**
- **Use responsive prefixes for layout direction switching** (mobile-first `flex-col lg:flex-row`) and scale text responsively at breakpoints rather than `clamp()` or viewport units.
- **CSS modules** (`*.module.css`) are reserved for component-specific keyframe animations that Tailwind cannot express. Located in `app/styles/components/`. Include `will-change`, `transform: translateZ(0)`, and `@media (prefers-reduced-motion)` for animated elements.
- **Motion and animations:** Use Tailwind CSS transitions or CSS transitions for simple hover, opacity, and state changes. Do not introduce new animation libraries, and do not add new uses of Framer Motion, react-spring, tsparticles, or Spline (all scheduled for removal in PR 3).

## Anti-Patterns

- **Never hardcode API endpoints or credentials.** Use environment variables.
- **Never manipulate the DOM directly.** No `document.createElement`, `document.getElementById`, `innerHTML`, or `querySelector` in React components. Use refs and state.
- **Never install duplicate-purpose or unjustified packages.** Check `package.json` first. Every new dependency needs explicit justification.
- **Never put business logic in `page.tsx`.** Page files compose components and set metadata. Data fetching, transformation, and API calls belong in services or utility modules.
- **Never use `console.log` in committed code.** `console.error` is acceptable in `catch` blocks.
- **Never skip `alt` text on images.** Every `<Image>` must have descriptive `alt` text.
- **Never use inline `style={}` for Tailwind-achievable properties.** Inline styles are only acceptable for CSS custom properties or truly dynamic computed values.
- **Never commit `.env*` files or secrets.** Keep `.gitignore` intact.
- **Never add `<style>` tags or scattered global CSS rules.** Global styles live in `app/globals.css`.
- **Never create components that only work at a single viewport size.** Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`).
- **Never use arbitrary hex colors (`bg-[#hex]`).** Use the project's design tokens defined in `globals.css` and `tailwind.config.ts` from root `DESIGN.md`.
- **Never use unescaped apostrophes in JSX text.** Use `&apos;` or move text to a JS string variable (`react/no-unescaped-entities` is error-level).

## Testing, Linting, and CI

- **Test framework:** Vitest + React Testing Library (`npm run test`). Mock all external API calls; never hit real endpoints in tests.
- **Linting:** ESLint 9 flat config (`eslint.config.mjs`) with `next/core-web-vitals` and `next/typescript`. Run `npm run lint` before every commit. Policy: zero warnings. Do not add `eslint-disable` comments without a written justification.
- **Type checking:** `npm run type-check` (`tsc --noEmit`).
- **Build gate:** `npm run build` must pass before any commit or PR.
- **CI:** `.github/workflows/ci.yml` runs on push and pull request to `main` (Node.js 26): agent config check, lint, type-check, test, and build.
- **Accessibility & Performance:** After UI changes, verify Lighthouse Performance >= 90, Accessibility >= 90, meaningful image `alt` text, keyboard navigation, and `prefers-reduced-motion`.

## Documentation File Convention

When creating documentation or markdown files for this project:

- **Format:** `{NNN}-{topic-kebab-case}.md` (3-digit zero-padded prefix, chronological within each folder).
- **Locations:** `.claude/sprints/` (sprint plans and progress), `.claude/docs/` (analysis, plans, decisions), `docs/guides/`, `docs/references/`, `docs/adrs/`.
- **Writing rules:** Start every document with a one-line summary (no heading, just a sentence). Follow with `## Overview` then content sections. Keep tone technical and direct. No orphan docs: reference every new doc from an existing one or from `AGENTS.md`. Keep documents under 200 lines; split longer docs.

## Git & Deployment

- **Platform:** Vercel, connected to GitHub. Merging to `main` triggers a production deployment.
- **Commit messages:** Conventional commits (`feat:`, `fix:`, `docs:`, `refactor:`, `style:`, `chore:`, `perf:`).
- **Never force-push to `main`.** This is a production branch.
- **Never commit generated or local-only files:** `.next/`, `node_modules/`, `*.tsbuildinfo`, coverage reports, `.worktrees/`, `development_plan/`.
- **Branch strategy:** Feature branches off `main`, merged via PR. The owner merges PRs; agents never merge.

## Known Technical Debt

Track these. Do not add to them. Fix them when touching adjacent code.

| Issue | Location | Severity |
|---|---|---|
| No `error.tsx` / `not-found.tsx` | App Router error boundaries missing | Low |
| Legacy portfolio and banned animation deps | Scheduled for PR 1 to PR 3 | High |

**Resolved:** Hardcoded chatbot endpoint and EmailJS credentials moved to env vars (Sprint 1), sitemap/robots added (Sprint 1), Vitest test suite and GitHub Actions CI added, agent rules unified into `AGENTS.md` (PR 0).
