# Rishvi website: rules for AI agents

Read this file before you change any code. It says how the project is organised, which rules every change follows, and where new code goes. If a request breaks a rule here, say so and ask before you go on.

This is the rebuild of rishvi.co.uk (WordPress) as one Next.js App Router application in TypeScript. Pages are moved over one at a time. The words stay the same as on the live page, except on the homepage, About Us and Services, which were rewritten for search at the owner's request, and the dates and rules on the two e-invoicing pages, which follow the official sources named in their data files; the design follows this project.

## 1. Architecture

A feature-based modular monolith with three layers. Imports go in one direction only:

    src/app  ->  src/features/*  ->  src/shared

| Layer | What it holds | Rule |
| --- | --- | --- |
| `src/app/` | URLs, page metadata, the root layout | Keep files short. No business logic and no large markup |
| `src/features/` | Components, data and types of one page or business area | May use `shared/`. Never imports another feature or `app/` |
| `src/shared/` | Code that two or more features use | Never imports from `features/` or `app/` |

- Import a feature or a component folder from outside only through its `index.ts`, for example `@/features/home`.
- When a second feature needs something, move it to `shared/`. Do not copy it and do not import it across features.
- Use the `@/` alias between layers and relative paths inside a feature.

## 2. Where new code goes

| I want to | Put it in |
| --- | --- |
| Add or change an article | `content/posts/[section]/[slug].mdx` and its picture in `public/posts/`; see `README.md` |
| Change how articles look | `src/features/blog/` |
| Add or change a documentation page | `content/docs/[slug].mdx`; see `README.md` |
| Change how documentation pages look | `src/features/docs/` |
| Add or change a service page made from blocks | `src/features/marketing-pages/data/`; see `README.md` |
| Change what clients say | `src/shared/config/testimonials.ts` |
| Add a page with its own design | `src/app/[url]/page.tsx` and its own folder in `src/features/` |
| Add or change a section | `src/features/[feature]/components/[Section]/` |
| Change text, lists or numbers on a page | `src/features/[feature]/data/` |
| Change the header or footer | `src/shared/components/layout/` |
| Add a reusable button, card or control | `src/shared/components/ui/` |
| Add a section that several pages show | `src/shared/components/sections/` |
| Add a colour, size, corner or shadow | `src/shared/styles/tokens.css` |
| Add an internal link | `src/shared/config/routes.ts` |
| Change menus | `src/shared/config/navigation.ts` |
| Change the numbers in the `Stats` band | `src/shared/config/stats.ts` |
| Change company details or social links | `src/shared/config/site.ts` |

All forms belong in `src/features/lead-capture/`: one Zod schema per form, and the server-only code that checks and sends the email (`server/`). The forms for contact, the Linnworks audit and job applications share `LeadForm`, `lead.schema.ts` and `receiveLead.ts`; the one for job applications also takes a CV (`server/cv.ts`). The route file passes a form to the page, because features never import each other.

Redirects for old URLs are in `src/shared/config/redirects.ts`. `sitemap.ts` lists `builtRoutes`, the articles and the documentation by itself. `Banner` writes the breadcrumb for search engines.

## 3. What a feature looks like

    src/features/contact-us/
      index.ts                  exports the page component only
      ContactUsPage.tsx         the sections in page order
      data/content.ts           the text and lists, typed
      components/Channels/
        Channels.tsx            Server Component: text and markup
        ChannelsMotion.tsx      'use client': animation only
        Channels.module.css     styles of this component only
        index.ts

A feature with types that several files use keeps them in `[feature].types.ts`. The route file only sets `metadata` and returns the page component; `src/app/contact-us/page.tsx` is the example to follow.

## 4. Code rules

- **Server Components by default.** Add `'use client'` only for hooks, browser features, forms or GSAP, and keep that component small.
- **Strict types.** Type all data. No `any`, no `@ts-ignore`.
- **Named exports.** Only files in `src/app/` use default exports.
- **No hard-coded URLs.** Internal links come from `routes` through `pageHref()`, which opens pages that are not built yet on the live site. Use `externalLinkProps()` for other websites.
- **Keep the WordPress URLs.** Slugs match the live site and end with a slash.
- **SEO text** (title and description) lives only in the `metadata` of the route file, or in the header of an article or documentation page.
- **Articles and documentation pages** are read through `@/shared/lib/content`. Their title, date and other details are written only in their own file.
- **Forms** are validated on the server with a Zod schema. Never trust only the browser, never log what a visitor wrote, and only say "sent" when the mail service has accepted the message.
- **Not in this project:** Tailwind, Redux, a database, a separate backend. Ask before you add any package.
- **Secrets** and private details never go in the code. The repository is public.
- **Comments** are short and say why, not what. Leave no unused code or files behind.

## 5. Styles

- One CSS Module per component, with values from `tokens.css`. No new colours or sizes when a token fits; only drawings have some colours of their own.
- **Text has three sizes**, the same on every page: `--text-body` for paragraphs and leads, `--text-card` for text in cards, lists and answers, `--text-small` for dates, notes and tight places. Each has its own `-line` height. Text is `--text` or `--navy`, never grey, and never below 15px; only labels, the menu and the bar above it are smaller. Card titles use `--title-small`, or `--title-large` for large cards, both with `--title-line`. Tables use `--text-card`. Breadcrumbs, tabs and similar controls use `--text-control`, the label above a heading `--text-label`. Do not write a size or line height of your own for these.
- **Running text is justified** on every page and screen: paragraphs, list items, cards, steps and answers. `base.css` does it for `p`, `li`, `dd` and `blockquote` in `main` and the footer, so write no `text-align` for them. Headings, labels, buttons, menus, tables, addresses and centred text are never justified. A block with centred words has `--edges: center` next to `text-align: center`; its words are then not split either. `EvenText` finds the line breaks with even spaces, a little at a time and before the text comes on the screen. Only when a space would still be wider than one letter size does the text get the ragged edge, together with its neighbours in the same row. When that happens often in a narrow column, make the column wider. The service cards of the homepage are centred. The cards of the homepage products, the testimonials and the certificates have straight edges in any case (`--straight: always`).
- **Large areas are light purple** (`--lilac-grad`, edge `--lilac-line`) with navy text and violet icons: tiles behind awards, big cards. Strong purple or navy is for the band with numbers, the footer, the product cards of the homepage, a panel that must stand out, buttons and small accents. Do not add another large strong area.
- Show text from `data/` with `keepWhole(text)`, so words like e-commerce stay on one line. In a flex or grid row, put it in a `<span>`.
- The theme is navy, violet, blue and a light tint, plus white. Do not add another theme colour. Drawings follow this too; only skin, brand logos and red warning marks have other colours.
- White words on a gradient need 4.5:1 at its lightest point; measure every colour of it. `--btn-grad`, the footer and `Stats` just pass, so do not make them lighter. Small violet words on a tint use `--violet-dark`.
- Name the stand-in with the font: `Sora, 'Sora Fallback', sans-serif`. It has the same widths (`base.css`), so the page does not jump when the font arrives.
- An element with a sentence in it is never `flex` or `grid`: a link or bold word inside would become a column of its own.
- Never style bare elements such as `section` or `h2` in a component file. `base.css` does that for the whole site.
- `base.css` already gives every section its space above and below. Do not add your own.
- CSS Modules rename ids as well as classes. For an id of another component write `[id='name']`, not `#name`.
- Professional first, creative second: no 3D tilt, no needless height or empty space.

The site must look the same on every page, so use the shared parts:

| For | Use |
| --- | --- |
| Label, heading and lead text of a section | `SectionIntro` |
| The main button | `Button` (it brings its own arrow; with `type="submit"` it sends a form) |
| The title area of an inner page | `Banner`: the words are in the middle, or on the left when a picture stands beside them |
| The closing banner, if the live page has one | `Cta` |
| Slider arrows and lines | `SliderControls` |
| Numbered steps or questions that open and close | `Accordion` (the homepage FAQ and the job list have their own) |
| Illustrated people | `People`; small ones in an isometric drawing: `Figure` from `Isometric` |
| The drawings of the Odoo services | `OdooScenes` |
| Parts for flat drawings: tiles, bars, windows, boxes | `FlatDrawing` |
| An app's real screens in phones | `PhoneStage` in `features/linnworks/components/`. Small text in a picture stays sharp only with a file of the shown width in `srcSet` and without endless movement |
| A drawing on a Linnworks page | `LiveDrawing` with a scene from `features/linnworks/drawings/`; build it from `parts.tsx` and add it to the page's map (`servicePages`, `appPages`, `results`) |
| The icon of a card on the Linnworks pages | `CardIcon` in `features/linnworks`; add the title to its `icons.ts` |
| The round WhatsApp and chat buttons of every page | `ContactCorner`. Nothing of Tawk.to may load before a visitor opens the chat; keep the bottom corners free of other fixed parts |
| Links in an MDX file; a list of links that opens on small screens | `ContentLink`; `FoldBox` |
| A video that opens over the page | `VideoDialog` with `PlayMark` |
| A band with numbers | `Stats` (company numbers, or the page's own) |
| The questions of an inner page | `Faq` |
| Article cards | `News`; `postCard()` makes a card from an article |
| Cards | `--radius-card` or `--radius-small` with `--shadow-card`; under the mouse `--lift` with `--shadow-raised` |

When you change one of these, check every page that uses it.

## 6. Animation

- Import GSAP only from `@/shared/animation/gsap`, and use `useGSAP()`.
- Run animations inside `gsap.matchMedia()` with `media.motion`, so visitors who asked for less motion see a still page.
- The content must be visible and readable without JavaScript. Never hide it in CSS and wait for an animation to show it.
- `gsap.ts` also works around a fault of ScrollTrigger that could leave a page blank. Test it before you remove it: open a Linnworks service page and jump to its end while it loads, about 100 times.
- Find elements by `data-motion`, never by class name. Parts of a drawing use `data-build` (see `build.ts`).
- Use the ready-made parts first: `RevealSection` for entrances, `BuildOnScroll` for drawings (`BuildOnLoad` at the top of a page; both start with a part already drawn, so no frame is empty), `presets.ts` for the site's timing. Always spread a preset (`{ ...FADE_UP }`), because GSAP changes the object it gets.
- Simple hover and fade effects are plain CSS.
- Prefer animating `transform` and `opacity`. No large CSS blur filters; they made the homepage slow. Use gradients.
- A drawing plays by itself once a small part of it is on the screen (`BuildOnScroll`, `playWhenSeen` in `build.ts`). It does not follow the scroll: a visitor may stop anywhere and must never see it half finished.
- Nothing may jump or move the layout while it loads or scrolls. Give pictures and frames a fixed size.
- Do not hold the page in place while someone scrolls. The walking person on the Career page is the one approved exception.
- `SmoothScroll` (Lenis) runs on every page. Give an element that scrolls by itself `data-lenis-prevent`.

## 7. Adding a page

1. Read the live page and keep its words exactly. Report mistakes in the text instead of changing them silently.
2. Create the feature folder as in part 3 and the route file in `src/app/`.
3. Build it from the shared parts in part 5.
4. Add its route to `builtRoutes` in `src/shared/config/routes.ts`, so the menus open it here.
5. Add the feature to the structure list in `README.md`.

## 8. Before you say it is done

- `npx tsc --noEmit` and `npm run build` pass.
- The page works at 1510, 820 and 390 pixels wide: no sideways scrolling, no console errors.
- Columns next to each other end at about the same height: no more than about 120px apart at 1907, 1510, 1280 and 1024 pixels wide. In a list that opens and closes, check it with every item open. Make the drawing larger or change the layout; never fill the gap with words or empty space.
- It has one `h1`, headings in order, alt text on pictures, a visible keyboard focus and readable contrast (4.5:1).
- It is still complete with reduced motion and without JavaScript.
- No feature imports another feature, and `shared/` imports nothing from `features/` or `app/`. There is no linter yet, so check this yourself.
- You never submitted a form on the live site.
- Say what you did not test.

## 9. Git

- Commit small, finished steps with a clear message, and only when the owner asks for the change.
- Push only when the owner asks. Never force-push.
- `main` on GitHub is published automatically by Vercel, so a push to it changes the online site.

## 10. Known gaps

The code does not follow the plan here yet. Do not fix these in passing; they are separate tasks for the owner to approve.

- Internal links are plain `a` elements. The plan is `next/link`, changed everywhere in one go.
- There is no linter for the import direction, and there are no automated tests.
- Two drawings still use a CSS blur: `WhyUsScene` (About Us) and `PlatformScene` (Linnworks Developer Services).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Pictures, theme and animation of new pages

- **Images:** Save new pictures in `public/` as **WebP**, including ones downloaded from the live site. Convert PNG and JPG before adding them, and check that text in screenshots and logo edges stay sharp. Keep SVG for vector art and AVIF files as they are. Keep another format only when WebP would be larger or the format is required (`opengraph-image.png`, `apple-icon.png` and `icon.svg` in `src/app/`, and video posters that have a JPG fallback).
- **Theme and animation:** New pages follow the look and motion polish of the About Us section (About Us, Career, Linnworks Developer Services, Hire Developer). Reuse `Banner`, `SectionIntro`, `RevealSection` and `Cta`, the styles in `src/shared/styles/tokens.css`, and the helpers in `src/shared/animation/`. Alternate `white` and `--light` section backgrounds where possible. Avoid heavy one-off scroll scenes on every detail page, and instead reuse the standard motion patterns so pages never feel static:
  - **Directional reveals (`RevealSection`):** Use `data-motion="reveal"` (fade up), `reveal-left`, `reveal-right`, and `pop` (with optional `data-delay`) to give paired columns clear left/right balance instead of uniform fade-ups.
  - **Card grids:** `GlowList` mouse-tracking glow, clean rounded `1px solid var(--line)` border (avoid full-width top gradient bars on every card in a grid — reserve edge accent bars for single featured panels like `VisionMission`), icon/number marker pop, and staggered bullet/text reveals (`FeatureCardsMotion` pattern).
  - **Numbered step lists:** Cascading step entrance with a drawing connector/progress line (`SetupStepsMotion`). Step sections of the Linnworks pages show one step at a time with `Stepper` (`features/linnworks/components/`) instead.
  - **Tables, media & lightboxes:** Staggered row reveals with a scroll-linked top progress bar (`RowsMotion`), subtle `Drift` parallax on paired/editorial images, `Unveil` wipe reveals on feature media, and native `<dialog>` lightboxes with `data-lenis-prevent`, backdrop/Escape close, focus restore, and soft scale-in animation (`VideoDialog` / `ScreenshotButton` pattern) instead of opening screenshots in a new tab.
  - **Hub/category pages:** One scene from `drawings/heroes/` that tells a short story in a loop (`StoryDrawing`, `Act`): one thing happens at a time, then it rests. The scene is drawn finished, never starts or stays with empty boxes, and phones get the same picture and the same story, only with its parts closer together and larger letters (`Stage`). This goes for every drawing and animation on the site: do not hide, replace or stop it on phones, unless its words could not be read. Ambient `FlowLines` drift behind it.
  - **Scroll direction (`scrub` vs `once`):** Use `scrub: 0.3` (reversible on scroll up) only for what looks complete at every point: connector/progress lines and media parallax/wipes (`SetupStepsMotion` line, `RowsMotion` bar, `Drift`, `Unveil`). Keep drawings, readable text, headings, cards, FAQ items, and table rows `once: true` so content never disappears when scrolling back up to re-read.
  - **Always:** Gate motion behind `media.motion` / `prefers-reduced-motion`, keep content visible without JS, and do not add sections or wording that are not on the live page unless asked.
