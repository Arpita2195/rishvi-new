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
- `src/features/hire-developer/` holds the Hire Developer page. The people in its drawings come from `components/People`.
- `src/features/linnworks/` holds the Macros page and the page of each macro (`/linnworks/<slug>/`). The macro pages' words and picture paths are in `data/pages.ts`; their pictures are in `public/linnworks/macros/`.
- The Custom Scripts page and its 18 script pages are in the same feature: the words are in `data/customScripts.ts` and `data/scripts.ts`, the pictures in `public/linnworks/custom-scripts/`.
- The Shipping Integration page and its 3 integration pages are there too: the words are in `data/shipping.ts`, the pictures in `public/linnworks/shipping-integrations/`.
- The On Screen Automation page and its 4 app pages are there as well: `data/onScreen.ts` and `public/linnworks/on-screen-automation/`.
- The Channel Integrations page and its 4 channel pages too: `data/channels.ts` and `public/linnworks/channel-integrations/`.
- `src/shared/` holds what every page can use: header, footer, button, site settings, routes, animation helpers and design tokens.

Imports go one way: `app` uses `features`, and `features` uses `shared`. Other code imports a feature only through its `index.ts`.

## Conventions

- Components are Server Components unless they need the browser. An animated section keeps its content in `Section.tsx` and its GSAP code in `SectionMotion.tsx`.
- `SmoothScroll` (Lenis) lets the page glide after the mouse wheel. Give an element that scrolls by itself `data-lenis-prevent`.
- Import GSAP from `@/shared/animation/gsap`. Animations find their elements by `data-motion`, not by class name.
- Each component has its own CSS Module. Colours, sizes, corners and shadows come from `src/shared/styles/tokens.css`.
- Every section starts with `SectionIntro`; `base.css` already gives it the space above and below. `Button` brings its own arrow, and sliders use `SliderControls`.
- Cards use `--radius-card` (or `--radius-small`) with `--shadow-card`, and `--lift` with `--shadow-raised` under the mouse.
- Links come from `src/shared/config/routes.ts`. Pages that are not built yet open on the live site. When you build one, add it to `builtRoutes`.

## Before WordPress is switched off

The Career page's Send Message button opens the application form on rishvi.co.uk (`applicationFormUrl` in `src/shared/config/routes.ts`). Give applications a new way in first, or that link will point back to its own page.

Three client logos in `src/features/home/data/clients.ts` still load from rishvi.co.uk: `OrangeLogo_y.svg`, `amrita-logo.svg` and `logo-1.svg`. Copy them to `public/uploads` and update the paths.
