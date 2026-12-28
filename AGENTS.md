# Rules for AI agents

This is the Rishvi website: Next.js (App Router), React, TypeScript in strict mode, CSS Modules, GSAP and Lenis. It replaces the WordPress site at rishvi.co.uk page by page. Follow these rules in every change. `README.md` says what each page's folder holds.

## Commands

    npm run dev        # http://localhost:3000
    npx tsc --noEmit   # type check
    npm run build      # must pass before a change is done

There is no test runner and no linter. Check your work in the browser (see "Before you finish").

## Architecture

    src/app/<route>/page.tsx      Route: metadata and one page component, nothing else
    src/features/<page>/          One folder per page
      index.ts                    Exports only the page component
      <Page>Page.tsx              The page's sections, in order
      components/<Section>/       One folder per section
      data/                       The page's texts and lists
    src/shared/                   What more than one page uses
      animation/                  GSAP setup, presets and helpers
      components/layout/          Header, footer and what is around every page
      components/sections/        Whole sections used on several pages (Banner, Cta, Stats)
      components/ui/              Small building blocks (Button, SectionIntro, Accordion ...)
      config/                     routes.ts, site.ts, navigation.ts
      lib/, styles/, types/       Helper functions, design tokens and base styles, shared types

1. Imports go one way: `app` -> `features` -> `shared`. `shared` never imports from `features`.
2. A feature never imports from another feature. When a second page needs something, move it to `shared`.
3. Import a feature or a component folder through its `index.ts`. Use `@/` for `shared` and `features`, and relative paths inside a feature.
4. Look in `shared` before you write a new component. Do not copy one to change a detail.
5. Do not add a package without asking first.

## Components

- Components are Server Components. Add `'use client'` only to the small part that needs the browser, not to the whole section.
- An animated section has two files: `Section.tsx` with the content and `SectionMotion.tsx` (client) with the GSAP code.
- One folder per component: `Name.tsx`, `Name.module.css`, `index.ts`. Use named exports; only files in `src/app` use default exports.
- No `any`, no `@ts-ignore`. Give props an interface.
- Comments are short and say why, not what.

## Content and links

- Texts live in `data/`, not in the JSX. Copy words, order, page title and description exactly from the live page. Do not invent or improve text; report mistakes you find.
- Never write an internal address by hand. Use `routes` with `pageHref()` or `linkHref()` from `src/shared/config/routes.ts`. They lead to the live site until a page is in `builtRoutes`.
- Spread `externalLinkProps(href)` on links to other websites, so they open in a new tab.
- Company details such as email, phone and social links come from `src/shared/config/site.ts`.

## Design

- Colours, sizes, corners, shadows and spacing come from `src/shared/styles/tokens.css`. Do not write a new value where a token fits. Only drawings may have colours of their own.
- The theme has four colours: navy, violet, blue and a light tint, plus white. Do not add another.
- Every section starts with `SectionIntro` (label, heading, lead). `base.css` already gives the space above and below; do not add more.
- `Button` is the only main button and brings its own arrow. Sliders use `SliderControls`.
- Cards: `--radius-card` or `--radius-small`, a `--line` border and `--shadow-card`. Under the mouse: `--lift` and `--shadow-raised`.
- The look is professional first, creative second. No 3D tilt, no needless height or empty space.
- The same thing looks the same on every page.

## Animation

- Import GSAP only from `@/shared/animation/gsap`, where the plugins are registered. Use `useGSAP`.
- Put every animation inside `gsap.matchMedia()` with `media.motion`, so visitors who ask for less motion get none.
- Find elements with `motionTargets` and `data-motion`, never by class name.
- Start with `RevealSection`, `introReveal` or `BuildOnScroll` before you write something new. Spread presets (`{ ...FADE_UP }`), because GSAP changes the object it gets.
- Content must be complete and visible without JavaScript. Hide things only from the animation code.
- Movement follows the scroll and never jumps. Do not hold the page in place while someone scrolls.
- Give an element that scrolls by itself `data-lenis-prevent`.

## Accessibility and speed

- One `h1` per page, headings in order, and `aria-labelledby` on sections.
- Everything works with the keyboard and shows the focus ring (`--focus-ring`). Text contrast is at least 4.5:1.
- Decoration gets `aria-hidden="true"` or an empty `alt`. Other pictures get a real `alt`.
- Pictures and frames have a fixed size, so nothing shifts, and `loading="lazy"` below the first screen.
- CSS Modules rename ids as well as classes. For an id from another component write `[id='name']`, not `#name`.

## Adding a page

1. Read the live page: words, links, title and description.
2. Create `src/features/<page>/` and `src/app/<route>/page.tsx`. Keep the live address, with a slash at the end.
3. Add the route to `builtRoutes` in `routes.ts`, and the folder to the README.
4. Start the page with `Banner`. End it with `Cta` if the live page has a closing banner.

## Before you finish

- `npx tsc --noEmit` and `npm run build` pass.
- Look at the page at 1510, 820 and 390 pixels wide: no sideways scroll, no console errors.
- Try the keyboard, less motion (`prefers-reduced-motion`) and JavaScript switched off.
- Never submit the forms on rishvi.co.uk while testing.
- No unused files, code or packages are left behind.

## Git

- Commit or push only when you are asked. A push to `main` puts the site online.
- This repository is public. Never commit passwords, API keys, `.env` files or private details.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
