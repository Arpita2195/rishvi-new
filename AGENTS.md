<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Architecture Rules

Feature-based modular monolith (**Next.js App Router + TypeScript**, migrating WordPress `rishvi.co.uk`).

### Tech Stack
- **Use:** Next.js (App Router), React 19, TypeScript (`strict: true`, `allowJs: false`), CSS Modules + design tokens, GSAP (`@gsap/react`), Lenis, `lucide-react`.
- **Do NOT add:** Tailwind, Redux, a database, or a separate backend.

### Layers & Import Direction (one-way only)
```text
src/app  ──▶  src/features/*  ──▶  src/shared
 (URLs)        (business areas)     (reused code)
```
- `src/app/` — Routes, metadata, root layout, global CSS imports. Keep route files short and free of business logic or large markup.
- `src/features/*` — Feature components, data, types, and logic. May import from `src/shared/`, **never** from another feature's private files. External code imports a feature only through its barrel `index.ts`.
- `src/shared/` — Code reused across features (layout, sections, UI primitives, animation, config, lib, styles, types). **Never** imports from `features/` or `app/`.
- Path alias: `@/*` maps to `./src/*`.

### Folder Structure
- **Currently built in `src/features/`:** `home`, `about`, `career`, `hire-developer`, `linnworks-developer-services` (each has `<Name>Page.tsx`, `components/<Section>/`, `data/`, optional `*.types.ts`, and `index.ts`).
- **Currently built in `src/shared/`:** `animation/`, `components/layout/`, `components/sections/`, `components/ui/`, `config/`, `lib/`, `styles/`, `types/`.
- **Planned (not built yet — do not assume they exist):** `content/` (MDX posts/docs), `scripts/`, `tests/`, `src/features/company/`, `marketing-pages/`, `blog/`, `docs/`, `lead-capture/`, `legal/`, Zod, MDX loader, `api/contact/route.ts`, `sitemap.ts`, `robots.ts`, `shared/lib/seo.ts`, `shared/lib/jsonld.ts`.

### Development Rules
1. **Server Components by default.** Add `'use client'` only for hooks, browser APIs, forms, or GSAP.
2. **Split animated sections** into `Section.tsx` (Server Component: content/markup) and `SectionMotion.tsx` (`'use client'`: GSAP animation only).
3. **GSAP & SmoothScroll:** Import GSAP only from `@/shared/animation/gsap` (where plugins are registered). Use `useGSAP()`, target elements via `data-motion` (not class names), respect `prefers-reduced-motion`, and keep content visible without JS. Add `data-lenis-prevent` to independently scrollable elements.
4. **Routing & URLs:** Keep WordPress-style URLs with a trailing slash (`trailingSlash: true`). Never hard-code internal URLs — use `src/shared/config/routes.ts` (`pageHref` / `linkHref`) and add newly built pages to `builtRoutes`.
5. **Styling:** One `*.module.css` per component using tokens from `src/shared/styles/tokens.css`. Do not style bare elements (`section`, `h2`, etc.) in component CSS modules.
6. **TypeScript:** Type all data and avoid `any`.
7. **Forms & Content (when added):** Validate forms and MDX frontmatter with Zod on both server and client; keep SEO fields in the page entry or post frontmatter.
8. **Images:** Save new pictures in `public/` as **WebP**, including ones downloaded from the live site. Convert PNG and JPG before adding them, and check that text in screenshots and logo edges stay sharp. Keep SVG for vector art and AVIF files as they are. Keep another format only when WebP would be larger or the format is required (`opengraph-image.png`, `apple-icon.png` and `icon.svg` in `src/app/`, and video posters that have a JPG fallback).
9. **Theme and animation:** New pages follow the look and motion polish of the About Us section (About Us, Career, Linnworks Developer Services, Hire Developer). Reuse `Banner`, `SectionIntro`, `RevealSection` and `Cta`, the styles in `src/shared/styles/tokens.css`, and the helpers in `src/shared/animation/`. Alternate `white` and `--light` section backgrounds where possible. Avoid heavy one-off scroll scenes on every detail page, and instead reuse the standard motion patterns so pages never feel static:
   - **Directional reveals (`RevealSection`):** Use `data-motion="reveal"` (fade up), `reveal-left`, `reveal-right`, and `pop` (with optional `data-delay`) to give paired columns clear left/right balance instead of uniform fade-ups.
   - **Card grids:** `GlowList` mouse-tracking glow, clean rounded `1px solid var(--line)` border (avoid full-width top gradient bars on every card in a grid — reserve edge accent bars for single featured panels like `VisionMission`), icon/number marker pop, and staggered bullet/text reveals (`FeatureCardsMotion` pattern).
   - **Numbered step lists:** Cascading step entrance with a drawing connector/progress line (`SetupStepsMotion` / `ConfigureStepsMotion`), plus scroll-scrubbed screenshot settle (`scale: 0.96 → 1`).
   - **Tables, media & lightboxes:** Staggered row reveals with a scroll-linked top progress bar (`RowsMotion`), subtle `Drift` parallax on paired/editorial images, `Unveil` wipe reveals on feature media, and native `<dialog>` lightboxes with `data-lenis-prevent`, backdrop/Escape close, focus restore, and soft scale-in animation (`VideoDialog` / `ScreenshotButton` pattern) instead of opening screenshots in a new tab.
   - **Hub/category pages:** One animated SVG scene (`BuildOnEnter`) with subtle continuous `.flow` pulses and ambient `FlowLines` drift.
   - **Scroll direction (`scrub` vs `once`):** Use `scrub: 0.3` (reversible on scroll up) for visual diagrams, connector/progress lines, and media parallax/wipes (`BuildOnEnter`, `SetupStepsMotion` line, `ConfigureStepsMotion`, `RowsMotion` bar, `Drift`, `Unveil`). Keep readable text, headings, cards, FAQ items, and table rows `once: true` so content never disappears when scrolling back up to re-read.
   - **Always:** Gate motion behind `media.motion` / `prefers-reduced-motion`, keep content visible without JS, and do not add sections or wording that are not on the live page unless asked.

### Where to Add New Code
- Homepage section: `src/features/home/components/<Section>/`
- Existing bespoke page update: owning feature in `src/features/<feature>/`
- New page route: folder in `src/app/` (add to `builtRoutes` in `src/shared/config/routes.ts`)
- Header / footer / global layout: `src/shared/components/layout/`
- Reusable UI primitive: `src/shared/components/ui/`
- Shared page section (Banner, Cta, Stats): `src/shared/components/sections/`
- Colors, font sizes, spacing, shadows, radii: `src/shared/styles/tokens.css`
- Code shared by two or more features: move it into `src/shared/`

See `README.md` for current conventions and pre-cutover caveats.
