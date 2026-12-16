# Kapil Group — Corporate Website

A responsive corporate website for **Kapil Group**, redesigned to reference [kapilgroup.com](https://kapilgroup.com) in design, navigation and content. Built with **Astro**, **Tailwind CSS** and a small amount of vanilla JavaScript for frontend interactions.

> **Demonstration project:** The site reproduces Kapil Group's public website copy for presentation purposes. Forms are front-end only — nothing is submitted or stored.

## Commands

> Requires **Node.js 22.23.4 or newer** (Astro 7).

| Command           | Action                                          |
| ----------------- | ----------------------------------------------- |
| `npm install`     | Install dependencies                            |
| `npm run dev`     | Start the development server at `localhost:4321` |
| `npm run build`   | Build the production site to `./dist/`          |
| `npm run preview` | Preview the production build locally            |

`vendor/` contains the WebAssembly (WASI) builds of Astro's native compiler and Markdown processor. Astro uses them automatically as a fallback when its native binaries cannot load (for example, when blocked by a Windows Application Control policy), so no extra configuration is needed.

## Pages

- `/` — Home (carousel hero, Welcome, What Sets Us Apart?, Our Legacy, Our Journey, Diversity & Inclusivity)
- `/businesses` — Businesses (Our Journey milestone carousel + all 18 business verticals)
- `/about` — About Us (stats, Promoter's Message, Mission, Vision, Philosophy)
- `/community` — Community (Education, Orphanage for Children, Cancer Care)
- `/careers` — Careers (life at Kapil Group, opportunities and application form)
- `/contact` — Contact Us (corporate office, contact form, map band)
- `/404` — Not found

Legacy routes redirect via `astro.config.mjs`:

- `/chit-plans` → `/businesses#chit-funds`
- `/branches` → `/contact`

## Features

- **Kapil Group design system:** deep indigo `#343697`, golden yellow `#feb900` accents, solid black sticky header, dark photographic heroes with a golden left-border heading, flat square corners and light Poppins typography.
- **Navigation mirrors kapilgroup.com:** Home, Businesses, About Us, Community, Careers, Contact Us, plus a golden Contact Us button.
- **Home hero carousel:** three slides with autoplay that pauses on hover, focus and hidden tabs; dots, prev/next controls and a slide counter. Motion is disabled under `prefers-reduced-motion`.
- **Businesses page:** horizontally scrollable snap-card journey timeline (19 milestones, 1981–2022) and 18 business verticals shown as accessible tabs with keyboard arrow navigation and hash deep-linking (`/businesses#precast`, `/businesses#media`, etc.). Without JavaScript all verticals render as stacked panels.
- **About page:** animated-on-scroll stat grid, full Promoter's Message letter from the Chairman, Mission, Vision and Philosophy bands.
- **Careers and Contact forms:** client-side validation with inline errors, `aria-invalid` / `aria-describedby` wiring, focus management and a success message. Demo only — no data leaves the browser.
- **Accessible mobile navigation:** focus trap, Escape handling, focus return and body-safe layout.
- **Accessibility:** skip link, visible focus rings, semantic landmarks, tab/tabpanel semantics, live regions and `prefers-reduced-motion` support.
- **SEO:** per-page titles and descriptions, canonical URLs, Open Graph/Twitter cards, Organization structured data, `robots.txt` and `sitemap.xml`.
- **Local assets only:** all imagery is served from `public/images/kapil/` — nothing is hotlinked.

## Content

All page copy lives in `src/data/content.ts`, transcribed from kapilgroup.com:

- `heroSlides`, `home`, `about`, `community`, `careers`, `contact`
- `journey` (19 milestones with year, title and paragraphs)
- `verticals` (18 verticals with icon, image, paragraphs, bullets, blocks, features, companies, groups and links)
- `businesses` (hero copy)

Brand details, navigation and footer link columns live in `src/data/site.ts`.

- **Name:** Kapil Group
- **Tagline:** Creating Value | | Cultivating Trust
- **Email:** contact@kapilgroup.com
- **Phone:** 040 - 49493100
- **Registered office (as published):** Kapil Towers, 15th Floor, Financial Dist, Gachibowli, HYDERABAD – 500032
- **Copyright:** © 2023 Copyright Kapil Group. All Rights Reserved.

## Design system

All visual values resolve to tokens in `src/styles/global.css`:

- **Brand:** deep indigo `#343697`, darker indigo `#2a2c7d`, near-black header `#0b0b0b`, ink `#1d1d1d`.
- **Accents:** golden yellow `#feb900` (buttons, underlines, highlights), amber `#e2a330` and `#b8790b` for text/links.
- **Surfaces:** white, neutral `#efefef` section bands, indigo `#343697` footer and cards, dark photographic bands with gradient overlays.
- **Typography:** Poppins — light 300 headings, 400–600 body/UI. Section headings get a short golden underline via `.section-title`; inner-page heroes use `.display-xl` with a golden left border.
- **Radii:** square corners only (all radius tokens are `0px`); circular elements use `rounded-full` individually.
- **Motion:** 200–700ms easing; reveal, carousel and panel animations are disabled under `prefers-reduced-motion`.

Legacy utility names (`navy-*`, `gold-*`, `cream-*`) are kept as semantic aliases mapped to the new palette so existing markup keeps working.

See [`DESIGN.md`](DESIGN.md) for the component contract, states, accessibility criteria and QA checklist.

## Structure

```text
public/
  images/kapil/      Local hero, section, portrait, vertical and partner imagery
  robots.txt
  sitemap.xml
src/
  components/        Navbar, Footer, Logo, Hero, PageHero, Icon
  data/              site.ts (brand/nav/footer) and content.ts (all page copy)
  layouts/           MainLayout — page shell with SEO and global scripts
  pages/             Astro file-based routes
  styles/            Tailwind theme and global styles
```

## Notes

- Fonts are loaded from Google Fonts (Poppins). To work fully offline, self-host the font files and update `MainLayout.astro`.
- The site URL in `astro.config.mjs`, `site.ts`, `robots.txt` and `sitemap.xml` is currently the placeholder `https://www.meenakshigroups.com`; update it to the production domain before launch.
- `astro.config.mjs` defines the `/chit-plans` and `/branches` redirects.
- `package.json` overrides Rollup with the WebAssembly build to keep the project buildable in environments where native Rollup binaries are blocked. Remove the override on a standard machine to use the native build.

## Form behaviour

Both forms are validated entirely in the browser:

- **Careers** (`src/pages/careers.astro`): first name, last name, email, phone, position applying for, resume (PDF/DOC/DOCX up to 5 MB) and optional additional information.
- **Contact** (`src/pages/contact.astro`): full name, contact number, subject, email and message.

Invalid fields receive inline error messages, `aria-invalid="true"`, and focus moves to the first invalid field on submit. On success the form resets and shows a confirmation message while a visible note states that the form is a demo. To connect a backend, replace the submit handlers in those two pages.
