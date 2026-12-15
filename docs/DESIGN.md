# MediCore design

The interface is an editorial operations ledger: warm paper, deep teal ink, and a copper mark used sparingly. It should read like a hospital’s printed daybook that learned to be a product, not like a template of gray cards on a gradient.

Tokens live in `src/app/globals.css`. Fonts are loaded in `src/app/layout.tsx` with `next/font`.

## Palette

All colors are OKLCH, exposed as CSS variables and Tailwind colors (`bg-paper`, `text-ink`, `bg-teal`, `text-copper`, `border-rule`).

| Token | Role | Light intent |
| --- | --- | --- |
| `--paper` / `--background` | Page ground | Warm uncoated paper, not pure white |
| `--ink` / `--foreground` | Text | Teal-black, dense enough for long copy |
| `--teal` / `--primary` | Actions, links, active nav | Deep clinical teal, never bright cyan |
| `--copper` | A single accent: rules, the mark, one number | Burnt copper, used once per view |
| `--rule` / `--border` | Hairlines | Warm gray-green, like a printed rule |
| `--card` | Raised paper | A step lighter than the page, with a border |
| `--chart-1` … `--chart-5` | Charts | Teal, copper, olive, ochre, ink blue |

Dark mode inverts the ledger: ink ground, paper type, the same copper. Do not introduce purple, electric blue, or glow.

`--radius` is `0.2rem`. Corners stay tight. Pills are reserved for nothing important.

## Type

- **Fraunces** (`font-display`, and `h1`–`h3`) for headlines and the wordmark. Optical size is left on. Weight sits around 520, with tight tracking (`-0.025em`).
- **Public Sans** (`font-sans`) for UI, tables, forms, and body copy. It is the face used by civic interfaces: plain, wide enough for MRNs and money, not a geometric display sans.

Do not set card titles or table headers in Fraunces. Serif is for the thing a person reads first; the working surface stays sans.

Numerals in metrics use `tabular-nums`.

## Layout

Marketing pages sit in `src/app/(marketing)` and share `SiteHeader` / `SiteFooter`.

- Measure: `max-w-[1180px]`, page padding `px-5 md:px-8`.
- Heroes are asymmetric. The headline occupies the left column; a product figure sits lower on the right. Do not center a headline over three icon cards.
- Sections alternate a full-bleed ink band with paper. Rules (`border-rule`) do more work than shadows.
- Module indexes are numbered lists with a sentence each, linking into `/product#…`. Icons are not the design.
- Product figures in `src/components/marketing/mocks.tsx` are built from the same fields the app shows: MRN, status, invoice lines, stock on hand. They are markup, not screenshots.

The signed-in shell uses the same tokens. The sidebar is ink with a copper active bar. The dashboard is a ruled ledger (one panel of figures) plus a timetable and charts, not a grid of identical gray cards.

## Motion

Hover and menu open states use short opacity and color changes. `prefers-reduced-motion: reduce` collapses animation and transition duration and turns off smooth scrolling. Do not add looping illustration or parallax.

## Texture

The page background carries a 3px radial grain at very low contrast. It should disappear if you are not looking for it. Do not add gradient blobs, glassmorphism, or noise overlays that sit above content.

`public/images/pattern-texture.webp` is an additional paper grain for a few bands. It is decorative (`alt=""`). Do not stretch it as a hero.

A second set of frames is addressed by filename (`home-workflow-intake.webp`, `cta-band.webp`, and the rest of that list). `SlotImage` renders the file when it is present and a paper placeholder when it is not. Do not invent a different filename.

## Photographs

Marketing photographs live in `public/images/` and are rendered with `next/image` through `PhotoFrame`. They are editorial 35mm stills: cream, teal-black, one copper accent, no text in the frame. Native files are 1280×720 or 1152×864. `next.config.ts` caps image widths at 1280 so a retina layout does not ask the optimizer to invent pixels. Use `object-cover`, a real `sizes` value, and the alt text stored on each photo. Do not place a photograph as the only explanation of a module. The sentence still has to do the work.

## Voice

Copy names the desk, the record, and the constraint. Prefer “the invoice keeps the claim status next to the lines” over “streamline your revenue cycle.” Do not describe MediCore as a demo, sample, portfolio, or pitch anywhere in the interface. Prices on `/pricing` are the commercial tiers.

## What to avoid

- Default shadcn gray cards (`ring-foreground/10` on a neutral ground) as the page structure
- Purple or blue gradient meshes
- Centered hero plus a row of three icon cards
- Icon grids as the primary way to explain the product
- Buzzwords: seamless, empower, unlock, next-gen, robust, holistic, leverage
