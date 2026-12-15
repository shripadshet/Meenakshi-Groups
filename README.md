# Meenakshi Groups

A premium, responsive frontend website for a fictional chit fund and financial services company. Built with **Astro**, **Tailwind CSS** and a small amount of vanilla JavaScript for frontend interactions.

> **Demonstration project:** Plans, branch details, testimonials and figures are illustrative sample content. No backend, database, authentication or API calls are used.

## Commands

> Requires **Node.js 22.23.4 or newer** (Astro 7).

| Command           | Action                                       |
| ----------------- | -------------------------------------------- |
| `npm install`     | Install dependencies                         |
| `npm run dev`     | Start the development server at `localhost:4321` |
| `npm run build`   | Build the production site to `./dist/`        |
| `npm run preview` | Preview the production build locally          |

`vendor/` contains the WebAssembly (WASI) builds of Astro's native compiler and Markdown processor. Astro uses them automatically as a fallback when its native binaries cannot load (for example, when blocked by a Windows Application Control policy), so no extra configuration is needed.

## Pages

- `/` — Home
- `/about` — About Us
- `/chit-plans` — Chit Plans
- `/community` — Community
- `/branches` — Branches
- `/contact` — Contact Us
- `/404` — Not found

The **Community** page lists the group’s ventures — MyChits, ChitXpert, Suvarna Bhagya, Kuberangold, Meenakshi Plantation, Meenakshi IT Solutions, MGP Gold and Kuberangold Palace. External venture links open in a new tab with `rel="noopener noreferrer"`.

## Features

- redBus design system: red primary actions, blue informational accents, soft pink surfaces, a 4px spacing scale, pinned 6–20px radii, soft two-layer elevation and Inter typography.
- Home page service-products overview across Loans, Savings Products and Other Services, plus a complete financial solutions hero.
- Light `#F2F2F8` canvas with soft `#FDE6E5` and accent `#FED9D5` section surfaces.
- Responsive layouts for desktop, tablet and mobile.
- Accessible mobile navigation with a focus trap, Escape handling and focus return.
- Scroll reveal animations and animated strength counters (respects `prefers-reduced-motion`).
- Interactive plan details using native `<dialog>` modals.
- Live chit plan category filters and branch search.
- Client-side contact form validation with inline errors and a demo success state. Nothing is submitted or stored.
- SEO metadata, canonical URLs, Open Graph/Twitter cards, Organization/FAQ structured data, `robots.txt` and a sitemap.

## Design system

The site is skinned with the redBus design system. All visual values resolve to tokens in `src/styles/global.css`:

- **Brand:** red `#D63941`, blue `#1155CC`, deep blue `#1814DB`, link blue `#0000EE`.
- **Accents:** green `#007B28`, soft pink `#FED9D5` and `#FDE6E5`.
- **Surfaces:** canvas `#F2F2F8`, raised `#FDFDFD`, soft pink surfaces.
- **Borders:** `#B0B0B0`; **text:** `#1D1D1D`, `#FDFDFD`.
- **Radii:** 6px, 8px, 12px, 16px, 20px, 999px only.
- **Spacing:** 4px base unit.
- **Motion:** 200–700ms standard easing; all of it disabled under `prefers-reduced-motion`.

See [`DESIGN.md`](DESIGN.md) for the component contract, states, accessibility criteria and QA checklist.

## Structure

```text
public/
  images/            Open Graph image, touch icon and community illustration
  favicon.svg
  logo.svg
  robots.txt
  sitemap.xml
src/
  components/        Reusable Astro UI components
  data/              Static sample content and TypeScript data models
  layouts/           Main page shell with SEO and global scripts
  pages/             Astro file-based routes
  styles/            Tailwind theme and global styles
```

## Notes

- Fonts are loaded from Google Fonts (Inter). If the site must work fully offline, self-host the font files and update `MainLayout.astro`.
- The site URL in `astro.config.mjs`, `robots.txt` and `sitemap.xml` is a placeholder; update it before deployment.
- `package.json` overrides Rollup with the WebAssembly build to keep the project buildable in environments where native Rollup binaries are blocked. Remove the override on a standard machine if you prefer the native build.

## Form behaviour

The contact form validates the name, Indian mobile number, email, subject, message and consent checkbox entirely in the browser. On success it shows a confirmation message and explicitly states that no data was sent. To connect it to a backend later, replace the submit handler in `src/components/ContactForm.astro`.
