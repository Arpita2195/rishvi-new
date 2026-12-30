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
- `src/features/odoo-partner/` holds the Odoo Partner page.
- `src/features/contact-us/` holds the Contact Us page.
- `src/features/lead-capture/` holds the contact form: its rules in `contact.schema.ts`, which the browser and the server both use, and in `server/` the code that checks and sends a message. `src/app/api/contact/` receives it.
- `src/features/blog/` holds the Blogs page and the look of an article. The articles themselves are in `content/posts/`.
- `src/features/portfolio/` holds the Portfolio page. The work is listed in `data/content.ts`, full-page screenshots of the websites are in `public/portfolio/sites/` (take them again with `node scripts/capture-portfolio.mjs`; it also writes their heights to `data/screens.json`), other pictures in `public/portfolio/`.
- `src/features/docs/` holds the Docs page at `/docs/` and the look of a documentation page. The pages themselves are in `content/docs/`; the categories of the Docs page are in `data/hub.ts`.
- `src/features/marketing-pages/` holds the service pages made from standard blocks: Website Development with its five platform pages, Services, Power Automate with its five Power pages, Software Development, Digital Marketing, Virtual Services, Multichannel Solutions, the Linnworks Efficiency Audit, Linnworks Reporting & SQL, Business Consultation, Linnacademy 2025, and UAE E-Invoicing and UK E-Invoicing. Pages that link to each other in a row (`others`) are listed in `data/groups.ts`.
- `src/features/booking/` holds the Booking page with the company's Microsoft Bookings calendar. Microsoft only shows it on pages with https, so on localhost a button opens it instead.
- `src/features/linnworks/` holds the Macros page and the page of each macro (`/linnworks/<slug>/`). The macro pages' words and picture paths are in `data/pages.ts`; their pictures are in `public/linnworks/macros/`.
- The Custom Scripts page and its 18 script pages are in the same feature: the words are in `data/customScripts.ts` and `data/scripts.ts`; the sample values in the drawings come from `data/sampleValues.ts`.
- The Shipping Integration page and its 3 integration pages are there too: the words are in `data/shipping.ts`, the pictures in `public/linnworks/shipping-integrations/`.
- The On Screen Automation page and its 4 app pages are there as well: `data/onScreen.ts` and `public/linnworks/on-screen-automation/`.
- The Linnworks Technical Support page (`/linnworks-technical-support/`) as well: `data/support.tsx` and `public/linnworks/technical-support/`.
- The Channel Integrations page and its 4 channel pages too: `data/channels.ts` and `public/linnworks/channel-integrations/`.
- The drawings of all Linnworks pages are in `src/features/linnworks/drawings/`; `results.tsx` holds the small result of each macro, script and integration.
- `src/features/legal/` holds the Privacy Policy, Terms & Conditions, Cookie Policy and Data Processing Agreement pages, and the policy and terms pages of the HabitFlow, Expense Tracker and Tracblu apps. Their words are in `data/*.mdx`.
- `src/shared/` holds what every page can use: header, footer, button, site settings, routes, animation helpers and design tokens.

Imports go one way: `app` uses `features`, and `features` uses `shared`. Other code imports a feature only through its `index.ts`.

## Pictures of the service pages

These are in `public/services/`:

- `website-*.webp`: websites from the portfolio page of rishvi.co.uk, on a background in our colours.
- `assistant-at-desk.webp`: photo by Vitaly Gariev on Unsplash (https://unsplash.com/photos/RoGw9buwZBg), free under the Unsplash License. It is a stock photo, not our team.
- `automated-flow.webp` and `search-results.webp`: our own example screens. Their sources are in `design/screens/`; open one in the browser, take a picture at twice its size and save it as WebP.

## Adding an article

1. Add `content/posts/[section]/[slug].mdx`. The folder and the file name become the address: `content/posts/odoo/my-article.mdx` opens at `/odoo/my-article/`.
2. Copy the header (between the `---` lines) from another article and fill it in. The build stops when something is missing there.
3. Write the text in Markdown: `##` for a section, `###` below it, `-` and `1.` for lists. Headings that start with `1.` or `Step 1:` get a number tile, `## Conclusion` and `## A practical example` a frame, and the `###` questions under `## FAQs` open and close. Points that all start with bold words (`- **Time:** text`) become the rows of a table, and numbered ones a path of steps. A part with a paragraph that is only a link becomes the dark closing box, with the link as its button. Links to our own pages and articles are written as `/contact-us/`.
4. `<CornerModel name="uae" />` shows the drawn 5-corner model (its words are in `src/shared/components/ui/CornerModel/models.ts`), and `<Video id="…" title="…" />` a YouTube video that loads after a click.
5. Add the picture in `public/posts/[section]/`, 1200 by 675 pixels, as `.webp` and `.jpg`.

The table of contents, the reading time, the cards on the homepage (the three newest of all) and on the Odoo Partner page (the three newest from `odoo`), and the two articles at the end (the same folder first) follow by themselves. Links to an article open it in this app as soon as its file exists.

## Adding a documentation page

1. Add `content/docs/[slug].mdx`. It opens at `/docs/[slug]/`.
2. Copy the header from another page there and fill it in. Pages with the same `category` are listed beside each other in their `order`; `scene` (a drawing beside the title) can be left out.
3. Write the text in Markdown. Points written as `- **Title**, text` become a table of features, or a panel with check marks under a heading that starts with "Benefits". A numbered list becomes a path of steps. `## Get Started` becomes the closing box, where a paragraph that starts with a link to `/contact-us/` shows it as the button. A page with eight or more `##` and `###` headings gets a table of contents by itself.
4. If other pages link to it, add its address to `routes` and `builtRoutes` in `src/shared/config/routes.ts`. If its category has a page of its own, add that to `categoryPages` in `src/features/docs/data/content.ts`.

## Adding a service page

1. Add `src/features/marketing-pages/data/[page].ts`: address, title, description and the blocks in page order. The block types are in `marketing-pages.types.ts`. Words between `**` and `**` are shown in bold. `[words](/about-us/)` is a link.
2. Add the page to the list in `src/features/marketing-pages/registry.ts`. It opens at `/[page]/`.
3. If it needs a drawing of its own, add it to `drawings/` and to the list in `drawings/index.ts`. The helpers for scenes with depth are in `drawings/iso.tsx`.
4. Add its address to `routes` and `builtRoutes` in `src/shared/config/routes.ts`.

## Conventions

- Components are Server Components unless they need the browser. An animated section keeps its content in `Section.tsx` and its GSAP code in `SectionMotion.tsx`.
- `SmoothScroll` (Lenis) lets the page glide after the mouse wheel. Give an element that scrolls by itself `data-lenis-prevent`.
- Import GSAP from `@/shared/animation/gsap`. Animations find their elements by `data-motion`, not by class name.
- Each component has its own CSS Module. Colours, sizes, corners and shadows come from `src/shared/styles/tokens.css`.
- Every section starts with `SectionIntro`; `base.css` already gives it the space above and below. `Button` brings its own arrow, and sliders use `SliderControls`.
- Cards use `--radius-card` (or `--radius-small`) with `--shadow-card`, and `--lift` with `--shadow-raised` under the mouse.
- The people in drawings come from `src/shared/components/ui/People`. `BuildOnScroll` builds a drawing with the scroll, `BuildOnLoad` when the page opens.
- Links come from `src/shared/config/routes.ts`. Pages that are not built yet open on the live site. When you build one, add it to `builtRoutes`.

## Contact form: what to set in Vercel

The forms on the Contact Us page and on the Linnworks Efficiency Audit page send each message as an email through Brevo (brevo.com), where rishvi.co.uk is already verified. Both use the same three settings. Without them the forms cannot do that, so the website shows a button to the form on rishvi.co.uk instead. The subject of an audit request starts with "Linnworks Efficiency Audit request".

1. In Brevo, open Senders and check that `website@rishvi.co.uk` is in the list. If not, add it with the name "Rishvi website".
2. In Brevo, open the settings for SMTP & API, then the API keys, and create a new key named "Rishvi website". If Brevo offers restricted access, allow only sending transactional emails. Brevo shows the key once.
3. In Brevo, open Security, then Authorized IPs, and make sure that blocking of unknown IP addresses is off for API keys. Vercel sends from addresses that change, so Brevo could refuse messages. Look here first if messages stop arriving.
4. In Vercel, open the project's Settings, then Environment Variables, and add for Production:

| Name | Value |
| --- | --- |
| `BREVO_API_KEY` | the key from step 2; mark it as sensitive |
| `CONTACT_FROM_EMAIL` | the sender from step 1: `website@rishvi.co.uk` |
| `CONTACT_TO_EMAIL` | who receives the messages: `info@rishvi.co.uk` |

5. Redeploy: the forms only appear after a new build. Then send one test message from each, check that it arrives and that "Reply" goes to the address typed in the form.

On your own computer the forms always show, and say that the message was not sent until the same three settings are in `.env.local` (copy `.env.example`). Never commit a real key: the repository is public.

Hidden field, shortest filling time and a limit per visitor keep simple spam out. If more gets through, add a limit in Vercel's firewall.

## UK E-Invoicing

The text of `/uk-e-invoicing/` comes from the separate website ukeinvoice.co.uk. While both are online, `canonical` in `src/features/marketing-pages/data/uk-e-invoicing.ts` names that website as the original for search engines, and its three article cards open there. Before that website is switched off, remove `canonical` and bring the articles over.

## Chat, WhatsApp and the message card

`src/shared/components/layout/ContactCorner/` holds the two round buttons of every page. The chat is the company's Tawk.to widget (`chatScript` in `src/shared/config/site.ts`); its script loads only when a visitor opens it, and its colours are set in the Tawk.to account. The card "Hey there!" is only on the homepage: after 20 seconds and some scrolling, once per visit, and not for 30 days after a visitor closed or used it.

## Before WordPress is switched off

The Career page's Send Message button opens the application form on rishvi.co.uk (`applicationFormUrl` in `src/shared/config/routes.ts`). Give it a new way in first, or that link will point back to its own page. The Contact Us and Linnworks Efficiency Audit pages have their own forms, but fall back to `contactFormUrl` and `auditFormUrl` while the settings are missing (see above).

Three client logos in `src/features/home/data/clients.ts` still load from rishvi.co.uk: `OrangeLogo_y.svg`, `amrita-logo.svg` and `logo-1.svg`. Copy them to `public/uploads` and update the paths.
