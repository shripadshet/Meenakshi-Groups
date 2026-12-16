# Kapil Group design system

Design and implementation notes for the Kapil Group corporate website. The
visual language references [kapilgroup.com](https://kapilgroup.com): deep indigo,
golden-yellow accents, a solid black sticky header, dark photographic heroes
with a golden left-border heading, flat square corners and light Poppins
headings. Tokens live in `src/styles/global.css`; every colour, radius, shadow
and motion value used by a component resolves to that file.

Legacy utility names from earlier iterations (`navy-*`, `gold-*`, `cream-*`)
remain as aliases mapped to the current palette, so existing markup keeps
working without raw hex values.

---

## 1. Foundations

### Colour

| Token | Value | Role |
| --- | --- | --- |
| `color-color-1` | `#1d1d1d` | Ink / text on gold |
| `color-color-2` | `#343697` | Primary indigo (brand bands, footer, panels) |
| `color-color-6` | `#feb900` | Primary golden yellow (buttons, rules, highlights) |
| `color-color-5` | `#1f7a3f` | Success |
| `color-color-7` | `#9096a0` | Muted metadata |
| `color-color-8` | `#ffd565` | Light gold (text on indigo) |
| `color-color-10` | `#efefef` | Neutral section surface (`cream-100`) |
| `navy-700` | `#2a2c7d` | Darker indigo (hover, overlays) |
| `gold-600` | `#e2a330` | Amber (links, icons) |
| `gold-700` | `#b8790b` | Link text on light surfaces |
| `color-danger` | `#c62828` | Validation errors |

**Semantic assignments**

| Semantic token | Use |
| --- | --- |
| `color-text-primary` | Default body copy |
| `color-text-heading` | Headings and strong text |
| `color-text-secondary` | Supporting paragraphs |
| `color-text-muted` | Non-essential metadata |
| `color-text-inverse` | Text on brand surfaces |
| `color-surface` | Cards, inputs |
| `color-surface-lavender` | Neutral `#efefef` bands (`bg-cream-100`) |
| `color-border` | Default borders |
| `color-border-strong` | Quiet gold-tinted borders |

Photographic bands (home "Our Journey", "Our Verticals", Mission, Vision,
careers sections, contact map) layer a dark indigo gradient over a local image
plus a subtle `.pattern-dots-light` texture. Flat panels use indigo `#343697`
with `.pattern-dots-light` at 25–35% opacity.

### Typography

**Font stack:** `"Poppins", Arial, sans-serif` (loaded from Google Fonts in
`MainLayout.astro`). One family, light display weights with regular body.

| Class | Size | Use |
| --- | --- | --- |
| `display-xl` | `clamp(2.4rem, 4.8vw, 4rem)`, weight 300 | Inner-page hero headings (`PageHero`) |
| `display-lg` | `clamp(1.9rem, 3.6vw, 3rem)`, weight 300 | Section headings |
| `display-md` | `clamp(1.45rem, 2.4vw, 1.9rem)`, weight 300 | Sub-section headings |
| `.lead` | 16px → 17px / 1.85 | Intro paragraphs |
| `.eyebrow` | 12px, 600, tracking 0.2em, uppercase | Small section labels with a 22px gold dash |

- Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- Heading `<em>` is forced to weight 300, normal style — no serif or italics.
- `.section-title` adds a 64px × 3px golden underline (centred inside
  `.text-center`).
- Body copy on light surfaces uses `#454545`–`#364d59`; on dark surfaces
  `rgba(255,255,255,0.78–0.88)`.

### Spacing, layout and shapes

- **Shell:** `.shell` — max width 1280px, horizontal padding 20px / 32px / 48px
  at mobile / `sm` / `lg`.
- **Section rhythm:** `.section-pad` — 80px → 96px → 112px vertical padding.
- **Breakpoints:** Tailwind defaults; layouts switch at `sm` (640px), `lg`
  (1024px).
- **Radii:** every radius token is `0px`. Surfaces are flat and square.
  Circular elements (if any) use `rounded-full` individually.
- **Icons:** inline SVG set in `src/components/Icon.astro` (Lucide-style strokes),
  sized via Tailwind `size-*`.

### Elevation

Shadows are restrained and mostly used on overlays and form focus rings:
`--shadow-card: 0 4px 24px rgba(0,0,0,0.07)` and `--shadow-soft`. Most surfaces
rely on 1px borders and colour contrast instead of shadows.

### Motion

- Interaction transitions: 200ms standard easing.
- Scroll reveal (`.reveal`): 700ms soft easing; an IntersectionObserver in
  `MainLayout.astro` adds `.is-visible` once. `--reveal-delay` staggers items.
- Hero entrance (`.hero-rise`): 800ms rise-in; `--rise-delay` staggers items.
- Home carousel: 900ms cross-fade, 6.5s autoplay interval, paused on hover,
  focus, hidden tab and disabled entirely under `prefers-reduced-motion`.
- All animations and smooth scrolling are neutralised under
  `prefers-reduced-motion: reduce`; `.reveal` is forced visible.

---

## 2. Components

### Header (`Navbar.astro`)

- Sticky, solid near-black `#0b0b0b` bar, 76px tall, bottom border
  `rgba(255,255,255,0.1)`; darkens to pure black with a soft shadow after 12px
  of scroll (`.is-scrolled`).
- Left: Kapil Group logo lockup (`Logo.astro`) — `logo.png` plus "KAPIL GROUP"
  and the tagline "Creating Value | | Cultivating Trust".
- Centre/right: nav links from `navLinks` — Home, Businesses, About Us,
  Community, Careers, Contact Us. Links are 14px, white at 76% opacity; hover
  and `aria-current="page"` turn white and draw a 2px gold underline.
- Far right: golden **Contact Us** button (hidden below `sm`; repeated inside
  the mobile menu).
- **Mobile (<1024px):** hamburger toggle with `aria-expanded`, `aria-controls`
  and dynamic `aria-label`; panel drops below the header with a fade/slide.
  Focus is trapped while open, Escape closes and returns focus to the toggle,
  clicking outside closes, links close the menu, and resizing to desktop closes
  it.

### Hero (`Hero.astro`, home only)

- Full-bleed dark photographic carousel, 78vh (560–780px), three slides.
- A visually hidden `<h1>` carries the page heading; each slide uses a
  `display-xl` title with a 3px gold left border, an eyebrow and a golden
  "Know More" button.
- Controls: gold/white dash dots (`role="tablist"`), `01 / 03` counter,
  previous/next square arrow buttons. Only the active slide is visible and
  exposed (`aria-hidden`).

### Page hero (`PageHero.astro`)

- Dark indigo band with a 40% opacity local image, gradient overlay, dot
  texture and 4px gold rules top and bottom.
- Optional eyebrow, `display-xl` title with a golden left border and optional
  description paragraph. Accepts a default slot for page-specific content
  (About stats).

### Buttons (`.btn`)

Minimum height 44px, square corners, 14px/600 label, optional 16px icon.

| Variant | Rest | Hover / active |
| --- | --- | --- |
| `.btn-gold` | Gold `#feb900` fill, ink `#1d1d1d` text | Lighter gold, subtle lift |
| `.btn-navy` | Indigo fill, white text | Darker indigo |
| `.btn-outline` | White fill, 1px border, indigo text | Gold border and fill tint |
| `.btn-ghost-light` | Translucent white fill/border, white text | Brighter white overlay |
| `.btn-sun` | Gold-tinted fill, ink text | White fill |

Disabled states reduce opacity and use `cursor: not-allowed`.

### Text link (`.text-link`)

Inline-flex link in amber/gold with an optional `arrow-right` or
`arrow-up-right` icon; hover underlines and nudges the icon.

### Businesses journey (`businesses.astro` — `#journey`)

- Dark indigo photographic band; heading, description and prev/next square
  arrows in the header row.
- `#journey-track` is a horizontally scrolling region (`role="region"`,
  `tabindex="0"`, `aria-label`) with `scroll-snap-type: x mandatory` and hidden
  scrollbars. Each of the 19 milestone cards (1981–2022) shows the year, "Since
  YYYY", a gold rule, title, paragraphs and an `NN / 19` counter.
- Prev/next buttons scroll by one card; they disable at the ends. A thin gold
  progress bar below the track tracks scroll position.

### Businesses verticals (`businesses.astro` — `#verticals`)

- 18 pill-style tabs (`role="tablist"`, `role="tab"`, `aria-selected`,
  `aria-controls`, roving `tabindex`) with icon and label; active tab is gold.
  ArrowLeft / ArrowRight / Home / End move between tabs.
- Each tab controls a panel (`role="tabpanel"`, `aria-labelledby`, `id` equal to
  the vertical slug) laid out as a 5/7 split: photographic image column with
  icon, "Vertical NN / 18" and label over a bottom gradient; content column with
  title, gold rule, paragraphs and optional data-driven sections — bullet list
  (Healthcare), 2×2 block grid (Media), numbered feature cards (Aviation),
  company list, grouped lists (Real Estate) and external links.
- **Progressive enhancement:** without JavaScript the tab list is hidden and
  every panel is rendered stacked with its own heading. With JavaScript
  (`html.js`), only `.is-active` is displayed.
- **Deep links:** hashes such as `#chit-funds`, `#precast` or `#media` (used in
  the footer) activate the matching tab on load and on `hashchange`, then scroll
  to it. `#journey` scrolls to the milestone carousel. A polite live region
  announces the selected vertical.

### Stats (`about.astro`)

Grid of four boxes over a translucent white grid on the About hero: golden
tabular value above an uppercase white label (2 Locations, 10 Crores
Turnover, 50 Gainfully Employed,  2000 Happy Customers).

### Promoter's Message (`about.astro`)

White card with a gold top border: indigo portrait sidebar (label, photo, name,
role, gold rule) and a letter column (greeting, paragraphs, a highlighted Core
Values checklist with indigo check tiles, remaining paragraphs and sign-off).

### Content cards and bands (`index`, `community`, `careers`, `contact`)

- **Flat cards:** white or `#f7f8fb` surface, 1px `rgba(46,49,53,0.1)` border,
  optional 3px gold top or left border.
- **Indigo panels:** `#343697` with light dot texture, white body text,
  `.gold-400` titles.
- **Photographic panels:** local image with a dark gradient overlay (bottom or
  left) and white/gold copy on top.
- **Checklists:** small indigo tile with a gold check icon, or a plain gold
  square tile on dark backgrounds.
- **Section headers:** eyebrow, `display-lg` title with `.section-title` golden
  underline, optional `.lead` paragraph.

### Forms (`careers.astro`, `contact.astro`)

- Fields use `.form-label`, `.form-input` and a hidden `.form-error` slot that
  becomes visible (`.is-visible`) with an icon.
- Rest: white fill, `#cfd3da` 1px border, square corners, 16px text. Hover:
  amber border. Focus: gold border + 3px `rgba(254,185,0,0.25)` ring. Invalid:
  `#c62828` border, pale red fill.
- Errors are linked through `aria-describedby`; invalid controls receive
  `aria-invalid="true"`; on submit focus moves to the first invalid field.
- Success is shown in a pale green panel with a gold left border and
  `role="status"` / `aria-live="polite"`. The form resets on success. A visible
  note states that the form is a demo and no data is sent or stored.
- **Careers:** First Name, Last Name, Email, Phone, Position Applying For,
  Resume (file input accepting `.pdf,.doc,.docx`, max 5 MB), Additional
  Information. Success: "Your application has been submitted successfully."
- **Contact:** Full Name, Contact No., Subject, Email, Message (min 10 chars).
  Success: "Your message has been sent successfully."

### Footer (`Footer.astro`)

Indigo `#343697` with a 4px golden top rule and dot texture. Four columns:
three link columns (Company, Businesses, More businesses — all businesses links
are deep links into `/businesses#<vertical>`), then the logo lockup, address,
phone and email. A bottom bar carries the copyright line.

### 404 (`404.astro`)

Dark indigo photographic band with a golden `404`, heading, supporting text
and "Return Home" / "Explore Our Businesses" actions.

---

## 3. Accessibility

- Skip link to `#main`; single `<h1>` per page (home uses an `sr-only` `<h1>`
  because the carousel titles are `<p>`).
- Landmarks: `<header>`, `<nav aria-label>`, `<main id="main">`, `<footer>`.
- Focus-visible: 2px gold outline with 2px offset (`:focus-visible`); form
  controls use the gold focus ring instead.
- Hero carousel: autoplay pauses on hover/focus/hidden tab, never under
  reduced motion; inactive slides are `aria-hidden`; controls have labels.
- Verticals tabs follow the ARIA tabs pattern with roving tabindex and keyboard
  support; each panel is labelled by its tab.
- Forms use explicit `<label for>`, inline errors linked by `aria-describedby`,
  `aria-invalid`, focus-to-first-error and `role="status"` success messages.
- Mobile menu traps focus, closes on Escape and returns focus to the toggle.
- Decorative images and patterns are `aria-hidden="true"` or empty-alt.
- All motion, smooth scrolling, scroll-snap behavior and transitions are
  disabled under `prefers-reduced-motion: reduce`.

**Testable checks**

1. Every interactive element shows a visible focus ring.
2. Body text meets 4.5:1; large display text meets 3:1.
3. The site is fully operable by keyboard (menu, carousel, journey scroller,
   tabs, forms).
4. At 360–500px and 1440px there is no horizontal overflow.
5. Screen readers announce tab selection and form errors.
6. Escape closes the mobile menu and returns focus to its toggle.

---

## 4. Content guidelines

- Page copy is transcribed verbatim from kapilgroup.com in
  `src/data/content.ts`; keep it in sync with the source when editing.
- Brand name: **Kapil Group**; tagline: **Creating Value | | Cultivating Trust**.
- Buttons use the source calls to action: "Know More", "Send Now", "Submit
  Application", "Get Directions", "Contact Us".
- Keep headings in the light Poppins display style; avoid introducing new
  colours, radii or fonts outside the token layer.
- External links (group companies/ventures) open in a new tab with
  `rel="noopener noreferrer"`.

---

## 5. Anti-patterns

- **New hex values or shadows.** Use the semantic tokens; add to the palette
  first if something is genuinely missing.
- **Rounded cards and pill buttons.** Radii are pinned at `0px`.
- **Serif or italic display type.** Headings are Poppins 300, normal style.
- **Light text on gold.** Gold buttons and highlights use `#1d1d1d` ink.
- **Hover-only affordances.** All content must remain reachable by keyboard and
  touch; lazy sections and tabs must work without a pointer.
- **Information hidden without JavaScript.** Business verticals stack visibly
  without JS; reveal animations fall back to visible.
- **Hotlinked images.** Store assets in `public/images/kapil/`.
- **Claiming forms send data.** The demo note must stay visible until a real
  backend is connected.

---

## 6. QA checklist

- [x] Production build renders all six routes plus 404 and both redirects.
- [x] Header nav order matches kapilgroup.com; Contact Us button present.
- [x] Home hero carousel controls, counter, autoplay pause and reduced-motion
      fallback verified.
- [x] Businesses journey scroller advances by card and disables arrows at the
      ends; all 19 milestones render.
- [x] Businesses verticals tabs (18), keyboard navigation and hash deep links
      (`#precast`, `#chit-funds`, etc.) verified.
- [x] Careers and Contact forms validate required fields, email/phone formats,
      resume type/size and show the success state; demo note present.
- [x] `/chit-plans` redirects to `/businesses#chit-funds`; `/branches` to
      `/contact`.
- [x] Mobile menu opens, traps focus, closes on Escape and returns focus.
- [x] Desktop (1440px) and mobile (500px) screenshots checked for overflow and
      image loading on every page.
- [x] `sitemap.xml`, `robots.txt`, canonical URLs, Open Graph metadata and
      Organization JSON-LD updated for the new routes.
