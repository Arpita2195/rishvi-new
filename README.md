# Rishvi homepage (Next.js)

The Vite homepage in Next.js (App Router) and TypeScript, with the same design and animations. Needs Node.js 20.9 or newer.

    npm install
    npm run dev      # http://localhost:3000 (add "-- -p 3001" for another port)
    npm run build
    npm run start    # runs the production build

## Structure

- `src/app/` holds the routes, the root layout and the global styles.
- `src/features/home/` holds the homepage: `HomePage.tsx`, one folder per section in `components/`, and the text and lists in `data/`.
- `src/features/about/` holds the About Us page in the same way. Its pictures are in `public/about-us/`.
- `src/features/career/` holds the Career page. Edit the job openings in `data/jobs.ts`.
- `src/features/linnworks-developer-services/` holds the Linnworks Developer Services page. Its drawings are SVG components next to their section.
- `src/features/hire-developer/` holds the Hire Developer page.
- `src/features/contact-us/` holds the Contact Us page. The office map is a drawing; Google Maps loads only after a click on View map.
- `src/shared/` holds what every page can use: header, footer, button, site settings, routes, animation helpers and design tokens.

Imports go one way: `app` uses `features`, and `features` uses `shared`. Other code imports a feature only through its `index.ts`.

## Conventions

- Components are Server Components unless they need the browser. An animated section keeps its content in `Section.tsx` and its GSAP code in `SectionMotion.tsx`.
- `SmoothScroll` (Lenis) lets the page glide after the mouse wheel. Give an element that scrolls by itself `data-lenis-prevent`.
- Import GSAP from `@/shared/animation/gsap`. Animations find their elements by `data-motion`, not by class name.
- Each component has its own CSS Module. Colours, sizes, corners and shadows come from `src/shared/styles/tokens.css`.
- Every section starts with `SectionIntro`; `base.css` already gives it the space above and below. `Button` brings its own arrow, and sliders use `SliderControls`.
- Cards use `--radius-card` (or `--radius-small`) with `--shadow-card`, and `--lift` with `--shadow-raised` under the mouse.
- The people in drawings come from `src/shared/components/ui/People`. `BuildOnScroll` builds a drawing with the scroll.
- Links come from `src/shared/config/routes.ts`. Pages that are not built yet open on the live site. When you build one, add it to `builtRoutes`.

## Before WordPress is switched off

The Career page's Send Message button opens the application form on rishvi.co.uk (`applicationFormUrl` in `src/shared/config/routes.ts`). The Contact Us page does the same for messages (`contactFormUrl`). Give both a new way in first, or those links will point back to their own pages.

Three client logos in `src/features/home/data/clients.ts` still load from rishvi.co.uk: `OrangeLogo_y.svg`, `amrita-logo.svg` and `logo-1.svg`. Copy them to `public/uploads` and update the paths.
