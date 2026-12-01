# The Vibe Restobar — Website Concept

An independent website concept for **The Vibe Restobar** (T. Nagar, Chennai), created by **Menefides** (founded by Dhanancheyan). This repository contains the presentation packages and static exports for the single-page concept site.

> **Status:** Independent concept/demo. Not the official website. The site includes `noindex, nofollow` metadata and visible concept notices until management approves official use.

## Screenshots

| Desktop | Mobile |
|---|---|
| ![The Vibe Restobar desktop hero screenshot](docs/screenshots/hero.jpg) | ![The Vibe Restobar mobile screenshot](docs/screenshots/mobile.jpg) |

![The Vibe Restobar full page preview](docs/screenshots/preview.jpg)

## What's in this repository

| Path | Description |
|---|---|
| `The-Vibe-Menefides-Client-Preview.zip` | Full project package: Next.js source, assets, scripts, and built static export (`out/`). |
| `the-vibe-presentation.zip` | Lightweight static presentation snapshot (prebuilt HTML/CSS/JS/images). |
| `docs/screenshots/` | README preview screenshots captured from the built site. |
| `the-vibe/`, `the-vibe copy/` | Empty directory entries present in the repository tree. |

## Quick preview (recommended)

The fastest way to view the site locally is to use the built preview package.

### Prerequisites

- **Node.js 22+** (the preview server is dependency-free; the full dev workflow also expects Node 22+)

### Run the preview

1. Extract the client preview package:

   **PowerShell**
   ```powershell
   Expand-Archive -Path ".\The-Vibe-Menefides-Client-Preview.zip" -DestinationPath ".\client-preview" -Force
   ```

2. Start the preview server:

   ```sh
   cd client-preview
   node scripts/preview.mjs
   ```

3. Open [http://127.0.0.1:4173](http://127.0.0.1:4173).

Press `Ctrl+C` to stop the server.

**Offline behavior:** Images, gallery, and mobile navigation work offline. Zomato, Google Maps, and the Menefides link require internet access. The call link uses the device's phone handler.

## Development (from extracted source)

After extracting `The-Vibe-Menefides-Client-Preview.zip`, run from the extracted project directory:

```sh
npm ci
npm run dev
```

Use the local URL printed by Next.js.

### Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Next.js development server (Webpack). |
| `npm run build` | Create static export build (`out/`). |
| `npm run preview` | Serve the built `out/` directory via `scripts/preview.mjs`. |
| `npm run lint` | Run Oxlint with React/JSX a11y/Next.js plugins. |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`). |

## Tech stack

- **Framework:** Next.js 16 (App Router, static export)
- **UI:** React 19, TypeScript
- **Styling:** Tailwind CSS 3, CSS motion
- **Icons:** Lucide React
- **Linting/Types:** Oxlint, TypeScript

## Project structure (inside `The-Vibe-Menefides-Client-Preview.zip`)

```text
.
├── app/                    # Next.js App Router entry, layout, global styles, page
├── components/             # UI components (Header, Hero, Gallery, Photo, Reveal, Brand)
├── data/
│   └── photos.json         # Photo metadata, credits, alt text, source links
├── lib/
│   └── venue.ts            # Venue details, external links, section/photo config
├── public/
│   └── images/             # Concept WebP imagery used by the default build
├── scripts/
│   ├── preview.mjs         # Dependency-free static server for `out/`
│   └── prepare-photos.mjs  # Helper for preparing licensed photo variants
├── out/                    # Prebuilt static export
├── IMAGE-SOURCES.md        # Image attribution and permission tracking
├── next.config.mjs         # Static export config (`output: 'export'`)
├── package.json
└── README.md
```

## Site sections

The single-page experience includes:

- **Hero** — introductory visual and branding
- **Experience** — lounge/ambience overview
- **Menu** — kitchen and cocktails preview with Zomato menu link
- **Events/Nightlife** — live music enquiry section
- **Gallery** — concept imagery gallery
- **Reservations** — Zomato booking and call actions
- **Visit** — address, phone, and Google Maps directions

## Replacing imagery

The default build uses AI-generated concept WebP illustrations from `public/images/`. Before using venue or photographer images publicly:

1. Obtain online-display permission and record owner, permitted use, duration, and required credits in `IMAGE-SOURCES.md`.
2. Add 720/1280/1920 JPEG variants for `hero`, `lounge`, `kitchen`, `cocktail`, and `music` to `public/images/`.
3. Update dimensions, alt text, photographer, and source in `data/photos.json`; update visible credits/captions as needed.
4. Set `NEXT_PUBLIC_LOCAL_PHOTOS=1` in `.env.local`, rebuild, and inspect desktop/mobile crops.

See `IMAGE-SOURCES.md` in the extracted package for current image attribution details.

## Venue/reference links

- [Zomato — Photos](https://www.zomato.com/chennai/the-vibe-t-nagar/photos)
- [Zomato — Menu](https://www.zomato.com/chennai/the-vibe-t-nagar/menu)
- [Zomato — Book](https://www.zomato.com/chennai/the-vibe-t-nagar/book)
- [District — The Vibe T. Nagar](https://www.district.in/dining/chennai/the-vibe-t-nagar)
- [Swiggy Dineout — The Vibe](https://www.swiggy.com/restaurants/the-vibe-thyagaraya-nagar-chennai-983180/dineout)

## Notes

- This is an **independent concept**; keep concept notices and noindex metadata until official approval.
- Reservations/menu details are external (Zomato); the demo does not collect bookings or guest information.
- Opening hours/future event dates were not confirmed for publication in the packaged concept.
