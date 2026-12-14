# Zafferano Milano

Website for Zafferano Milano, a restaurant on Via Monte Napoleone in Milan.

Zafferano Milano is a fictional restaurant. The phone number, street number, chef and figures on the site are made up. The site itself is a working Next.js app.

**Version:** 1.1.1

## What the site does

- One page: dish photo and booking buttons first, then hours, the room and kitchen, the menu, the wine list, the private room, the booking form and contacts.
- Italian and English copy, switched from the header (IT/EN). Italian is the default.
- Menu tabs by course, read from `data/menu.json`.
- Menu PDF download at `/api/menu`.
- Booking form that opens the guest's email app with the request filled in (`mailto:`). There is no booking backend.
- `Restaurant` structured data (schema.org) for search engines.

## Stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS 4
- Bodoni Moda, EB Garamond and Jost via `next/font`
- Python 3 and ReportLab for the menu PDF (optional, see below)

## Design

The 1.1.0 look is called "Boiserie": a dark wood-panelled room in bottle green and brass.

| Token | Value | Use |
|---|---|---|
| `ink` | `#101813` | page background |
| `panel` | `#16211b` | menu card, wine block, hours strip, footer |
| `ivory` | `#ede6d6` | headings, primary buttons |
| `body` | `#c8c0ae` | paragraphs |
| `muted` | `#9b9584` | captions, labels |
| `brass` | `#c4a165` | rules, active tab, focus |

- **Type:** Bodoni Moda for headings (`font-display`), EB Garamond for text (`font-serif`), Jost for interface text (`font-sans`).
- **Signature:** a short brass rule under each section title (the `.rule` class in `app/globals.css`).
- **Menu:** a card with tabs by course and dotted leaders up to the price.
- **Mobile:** the section links sit behind a "Sezioni" / "Sections" button in the header.

Colors and fonts are set once in `app/globals.css` (`@theme`) and `app/layout.tsx`.

## Getting started

Requires Node.js 22 or later.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm start       # serve the build
```

Set `NEXT_PUBLIC_SITE_URL` to the public URL in production so Open Graph links resolve.

## Project structure

```
.claude/skills/       unslop and ui-ux-pro-max design skills
app/
  globals.css         colors, fonts, shared styles
  layout.tsx          fonts, metadata, structured data
  page.tsx            the one-page layout
  api/menu/route.ts   menu PDF download
components/           page sections (Hero, Menu, Reservation, ...)
data/menu.json        dishes, prices, IT/EN descriptions
lib/content.ts        all site copy, IT and EN
lib/site.ts           phone, email, address
public/images/        photos and logo (hero-dish.jpg and room.jpg are the 4:5 crops used on the page)
public/menu/          static menu PDF (fallback)
scripts/              menu PDF generator
```

## Editing content

- **Copy:** `lib/content.ts`. Every string has an `it` and an `en` version; keep both in step.
- **Menu:** `data/menu.json`. Each dish has `name`, `description` (IT), `descriptionEn` and `price`. Set `"signature": true` to mark a house dish.
- **Contact details:** `lib/site.ts`. Hours live in `lib/content.ts` and in the structured data in `app/layout.tsx`.

After changing the menu, regenerate the static PDF:

```bash
python3 scripts/generate_menu_pdf.py public/menu/menu-zafferano-milano.pdf
```

## Menu PDF

`/api/menu` runs `scripts/generate_menu_pdf.py` to build the PDF from `data/menu.json`. If Python or ReportLab is missing (for example on Vercel), it serves `public/menu/menu-zafferano-milano.pdf` instead, so keep that file up to date.

## Docker

The `Dockerfile` builds a standalone Next.js server with Python and ReportLab installed, so the PDF is always generated live.

```bash
docker build -t zafferano-milano .
docker run -p 3000:3000 zafferano-milano
```

## Changelog

### 1.1.1

- Sharp photos: the hero and room photos are now 4:5 crops (`hero-dish.jpg`, `room.jpg`) that match their frames, with `sizes` that match the real display width and quality 85. Before, wide photos were squeezed into tall frames and the browser downloaded a version about half as wide as needed, then stretched it.
- README: new Design section.

### 1.1.0

- New "Boiserie" look: bottle green and brass, Bodoni Moda headings, ivory buttons, a brass rule under section titles.
- Menu shown as a card with dotted price leaders.
- Mobile navigation collapses into a "Sections" menu, so no link is cut off.
- Sentence-case labels and headlines without a final period.
- Added the unslop and ui-ux-pro-max agent skills under `.claude/skills/`.

### 1.0.2

- New design: dark room, lighter gold, left-aligned layout, booking and phone at the top.
- Removed the 3D intro screen and the three.js and framer-motion dependencies.
- Rewrote the Italian and English copy and added English dish descriptions.
- Menu PDF rebuilt from `data/menu.json`.
- Added structured data, phone number and street address.
- Repository docs, code comments and messages in English.
