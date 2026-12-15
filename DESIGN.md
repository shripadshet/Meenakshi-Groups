# redBus design system

Implementation notes for the redBus-skinned marketing site. Tokens live in
`src/styles/global.css`; every colour, radius, shadow and motion value used by a
component resolves to that file.

> **Surface note:** the redBus surface is a conversion-focused marketing
> presence with a rich, diverse palette and a complementary two-font
> typographic system. Audience inference is low confidence; verify business
> context before reusing this guide outside this project.

---

## 1. Overview

**Purpose.** Give the chit-fund site a conversion-focused marketing presence in
the redBus visual language: a light `#F2F2F8` canvas, red primary actions, blue
informational accents, soft pink surfaces, compact radii and soft two-layer
elevation.

**Use this system when** building marketing pages, plan comparison cards,
branch finders, enquiry forms and shared navigation.

**Do not use it when** designing dense back-office tables, a native mobile app
or any surface that needs a density scale and touch targets of its own.

**Principles**

- Consistency over novelty — reuse existing patterns before inventing new ones.
- Token-driven — every visual decision references a token, not a magic number.
- Accessible by default — compliance is a baseline, not a feature.

---

## 2. Tokens and foundations

### Colour

| Token | Value | Role |
| --- | --- | --- |
| `color-10` | `#F2F2F8` | Page background |
| `color-9` | `#FDE6E5` | Soft surface |
| `color-8` | `#FED9D5` | Accent surface |
| `color-1` | `#1D1D1D` | Text primary |
| `color-3` | `#0000EE` | Link text / focus |
| `color-4` | `#1155CC` | Accent blue |
| `color-5` | `#007B28` | Success |
| `color-6` | `#D63941` | Accent red / primary action |
| `color-2` | `#1814DB` | Strong border / pressed blue |
| `color-7` | `#B0B0B0` | Border / disabled |
| `color-11` | `#FDFDFD` | Text light / raised surface |

**Semantic assignments**

| Semantic token | Primitive | Use |
| --- | --- | --- |
| `color-text-primary` | `color-1` | Headings and body copy |
| `color-text-heading` | `color-1` | Display headings |
| `color-text-secondary` | `color-1` | Supporting copy |
| `color-text-muted` | `color-7` | Non-essential metadata only |
| `color-text-inverse` | `color-11` | Text on brand surfaces |
| `color-accent-blue` | `color-4` | Secondary action, links, focus |
| `color-accent-blue-bright` | `color-3` | Hover / active blue |
| `color-accent-red` | `color-6` | Primary action, error, emphasis |
| `color-accent-green` | `color-5` | Success |
| `color-surface` | `color-10` | Canvas |
| `color-surface-lavender` | `color-9` | Alternate section surface |
| `color-surface-blue` | `color-8` | Highlight surface |
| `color-surface-raised` | `color-11` | Cards, inputs, dialogs |
| `color-border` | `color-7` | Default border |
| `color-border-strong` | `color-8` | Divider / quiet border |

Brand surfaces use `.brand-gradient` (`#D63941 → #1D1D1D`). Pale surfaces use
`.brand-gradient-soft` (`#FED9D5 → #FDE6E5`).

The legacy utility names used by existing markup (`navy-*`, `gold-*`,
`cream-*`) are aliases inside the same token layer, so no raw hex reaches a
component. `navy` resolves to redBus neutrals and blues; `gold` resolves to the
redBus accent set; `cream` resolves to the redBus surfaces.

### Typography

**Font stack:** Inter, Arial, sans-serif. One family, two weights for hierarchy.

| Token | Size | Usage |
| --- | --- | --- |
| `text-xs` | 11px | Captions, metadata, badges |
| `text-sm` | 14px | Labels, secondary text, compact cards |
| `text-base` | 16px | Body text (default) |
| `text-lg` | 21px | Subheadings, emphasis |
| `text-xl` | 24px | Section headings |
| `text-2xl` | 28px | Section headings |

**Weight scale:** 400 · 500 · 700
**Line heights:** 28px · 24px · 20px · 16px · 25.2px · 36px

Display sizes used on marketing pages:

| Class | Size | Use |
| --- | --- | --- |
| `display-xl` | `clamp(2.25rem, 4.6vw, 3rem)` | Page hero |
| `display-lg` | `clamp(1.75rem, 3.4vw, 2.5rem)` | Section headings |
| `display-md` | `clamp(1.5rem, 2.4vw, 1.75rem)` | Sub-sections |
| `.lead` | 16px → 18px / 1.5–1.75 | Intro paragraphs |

Italic emphasis phrases stay in Inter at weight 700; no serif family is used.

### Spacing

**Base unit:** 4px. Layout padding, margins and gaps use the Tailwind 4px
scale; the extracted scale below is the reference for bespoke values.

`space-1: 1px` · `space-2: 2px` · `space-3: 4px` · `space-4: 6px` ·
`space-5: 8px` · `space-6: 12px` · `space-7: 14px` · `space-8: 16px` ·
`space-9: 17px` · `space-10: 20px` · `space-11: 24px` · `space-12: 32px` ·
`space-13: 36px` · `space-14: 76px` · `space-15: 299px` · `space-16: 315px`

### Shapes

**Pinned radius set:** `6px` · `8px` · `12px` · `16px` · `20px` · `999px`.
The reference surface also uses `0 0 16px 16px` and `16px 16px 0 0` for
sheet edges.

| Token | Value | Use |
| --- | --- | --- |
| `radius-sm` | `6px` | Controls, small chips |
| `radius-md` | `8px` | Buttons, inputs |
| `radius-lg` | `12px` | Icon tiles, compact cards |
| `radius-xl` | `16px` | Cards, panels, dialogs |
| `radius-2xl` | `16px` | Cards, media |
| `radius-3xl` | `20px` | Large panels |
| `radius-4xl` | `20px` | Large panels |

### Elevation

**Shadow:** `rgba(0, 0, 0, 0.08) 0px 2px 4px 0px,
rgba(0, 0, 0, 0.08) 0px 4px 8px 0px`.

All elevation tokens (`shadow-sm` through `shadow-float`) resolve to this
two-layer shadow. No coloured or large blurred shadows are used except the
decorative ambient glows inside hero and CTA bands.

### Motion

- Interaction transitions: **200ms** standard easing.
- Scroll reveal: **700ms** soft easing, disabled under
  `prefers-reduced-motion: reduce`.
- Decorative float: **7–9s** infinite, paused or disabled when reduced motion
  is requested.
- Duration tokens: `fast` = all/none, `slow` = 0.5s–1s.

---

## 3. Anatomy and variants

### Button (`.btn`)

**Parts:** container, label, optional leading/trailing 16px icon.

| Variant | Class | Rest | Hover | Active | Disabled |
| --- | --- | --- | --- | --- | --- |
| Primary | `.btn-gold` | Red fill, light label, 1px red border | Blue fill | Deep blue, 1px press | Grey fill, muted label |
| Secondary | `.btn-navy` | Blue fill, light label | Deep blue fill | 1px press | Grey fill |
| Outline | `.btn-outline` | White fill, 1px border, blue label | Blue border, pink fill | Soft pink surface | Grey fill |
| On dark | `.btn-ghost-light` | 4% light fill, 24% light border | 12% light fill | — | — |
| On gradient | `.btn-sun` | Pink fill, near-black label | White fill | Accent pink fill | — |

Minimum height 44px, 8px radius, 20px horizontal padding, 600 weight.

### Card (`.card`)

White surface, 1px `color-border`, 12–16px radius, `shadow-card`. Optional
eyebrow, title, body, metadata list and footer action. Hover raises the border
to `color-accent-blue-bright` or accent pink and shifts 4px; no scale
transforms.

### Form field (`.form-input`)

Label (14px, neutral), input, hint/error slot. Rest: `color-surface` fill,
`color-border` border, 8px radius. Hover: blue border. Focus: blue border plus
3px 18%-blue ring. Error: red border, red 12px message with `role` carried by
`aria-describedby`.

### Header, footer, hero, plan card, dialog, filters

All share the token set above. The header uses sentence-case 14px links with an
8px hover pill and blue underline. Dark bands (hero panel, stats, page heroes,
CTA, footer) use `.brand-gradient`. Badges use pink surfaces with `color-1`
text; never light text on pink.

### Responsive behaviour

- **Smallest supported width: 360px.** Single column; 20px page gutters; the
  mobile menu is a full-width sheet with a focus trap; plan cards stack.
- **Largest: 1440px.** 1264px max shell, 3-column card grids, two-column hero
  and form layouts.
- Grids switch at `sm` (640px), `md` (768px) and `lg` (1024px).

---

## 4. States and interactions

| Component | States documented |
| --- | --- |
| Button | default, hover, focus-visible, active, disabled |
| Link | default, hover (underline), focus-visible, active |
| Input / select / textarea | default, hover, focus, filled, invalid, disabled |
| Checkbox | default, focus-visible, checked, invalid |
| Plan card | default, hover, popular, dialog open |
| Filter chip | default, hover, focus-visible, pressed |
| Branch search | default, typing, no results, cleared |
| Navigation | default, active page, open sheet, scrolled |
| Form | default, validating, error summary, success |

- **Keyboard:** `Tab` / `Shift+Tab` move focus; `Enter` submits and activates
  triggers; `Escape` closes the mobile menu, clears search and closes dialogs;
  native `<dialog>` provides focus trapping and focus return.
- **Pointer / touch:** all targets ≥44px; hover effects are decorative only and
  never required to reveal content.
- **Overflow:** emails and long plan names truncate or `break-all`; card body
  copy wraps; grids never force horizontal scroll.
- **Empty:** branch search shows a dedicated empty panel with a reset action;
  plan filters always leave at least one category selectable.

---

## 5. Accessibility

- Focus is always visible: 2px `color-accent-blue` ring with 2px offset; inputs
  use a 3px blue focus ring.
- Body text uses `#1D1D1D` on `#FDFDFD` / `#F2F2F8` (≥ 16:1). Supporting copy
  uses the same primary neutral, not the border grey.
- `color-7` `#B0B0B0` is reserved for borders and disabled states, never body
  copy or essential metadata.
- Red primary actions use `#FDFDFD` text (≈ 4.6:1) and never white-on-pink.
- Buttons expose text labels or `aria-label`; icon-only controls (menu, close,
  search clear) carry labels.
- The mobile menu sets `aria-expanded`, `aria-controls` and `aria-hidden`, traps
  focus and restores focus on `Escape`.
- Plan dialogs use `aria-haspopup="dialog"`, `aria-controls`, `aria-labelledby`
  and native modal semantics.
- Live counts and validation summaries use `aria-live="polite"`; errors are
  linked with `aria-describedby` and `aria-invalid`.
- Decorative SVG/SVG groups are `aria-hidden="true"`; the hero illustration has
  an equivalent `sr-only` description.
- Motion respects `prefers-reduced-motion`; no essential information depends on
  animation.

**Testable checks**

1. Every interactive element shows a visible focus ring at ≥ 3:1 contrast.
2. All body and label text meets 4.5:1; large display text meets 3:1.
3. The entire site is operable with the keyboard only.
4. Zoom to 200% at 360px: no horizontal scroll, no clipped controls.
5. Screen reader announces validation errors when they appear.
6. Opening and closing a plan dialog returns focus to its trigger.

---

## 6. Content guidelines

- Sentence case for titles, labels and buttons. Reserve capitals for acronyms
  (`FAQ`, `EMI`, `PAN`) and the small footer column labels.
- Buttons are verbs: “Explore chit plans”, “Send enquiry”, “Show all branches”.
- Keep hero headlines under 12 words; card titles under 8 words; descriptions
  under 30 words.
- Placeholders are examples, never instructions: “Your full name”,
  “you@example.com”, “Search city, area or state…”.
- Error messages state what to do: “Please enter a valid 10-digit Indian mobile
  number.”
- Never promise returns. Plan figures are labelled “illustrative” unless they
  are a published scheme summary.
- Do not use full-uppercase text for body or paragraph content.

---

## 7. Anti-patterns

- **New hex values or drop shadows.** Use the semantic tokens; any new colour
  must be added to the palette first.
- **Mixing radius values.** Pin to the detected set — 6px, 8px, 12px, 16px,
  20px, 999px and the sheet-edge variants.
- **Arbitrary spacing.** Use the spacing scale; do not invent one-off padding.
- **White text on pink.** Fails contrast; use `color-1` on `color-8`/`color-9`.
- **Grey body copy.** `#B0B0B0` is a border token; body copy uses `#1D1D1D`.
- **All-caps paragraphs.** Headings and body are sentence case; caps are for
  short labels only.
- **Nested interactive elements** (e.g. a button inside a card-wide link). Use
  one primary target plus separate actions.
- **Hover-only affordances.** Plan details, contact data and branch actions must
  also work by keyboard and touch.

---

## 8. Authoring workflow

When creating or updating a component guideline for this system:

1. **State the intent** — one sentence on what the component does and why it exists.
2. **Map tokens** — list every colour, spacing, typography and radius token used.
3. **Define anatomy** — name each part and assign tokens.
4. **Specify states** — default, hover, focus-visible, active, disabled, loading, error, empty.
5. **Describe interactions** — keyboard, pointer, touch and edge cases (long content, overflow).
6. **Add accessibility criteria** — testable pass/fail checks.
7. **List anti-patterns** — concrete misuse examples with reasoning.
8. **Close with a QA checklist.**

---

## 9. QA checklist

`✓` verified in source or build. `○` requires a browser pass before release.

- ✓ Default state renders on all seven routes (production build passes).
- ✓ Hover, focus-visible and active states defined for actions.
- ✓ Input error and success states defined and keyboard reachable.
- ✓ All colours, radii, shadows and fonts resolve to tokens.
- ✓ Text sizes normalised to the 11 / 14 / 16 / 21 / 24 / 28 scale.
- ✓ Disabled states use the border-grey token, not body text.
- ○ Keyboard-only navigation verified (header, forms, dialogs, filters).
- ○ Responsive at 360px and 1440px; no horizontal overflow.
- ✓ Empty branch-search state documented and implemented.
- ✓ Anti-patterns listed above.
- ✓ Purpose, usage, structure and limitations documented in this file.
