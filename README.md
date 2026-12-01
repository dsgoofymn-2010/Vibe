# The Vibe Restobar

An independent website concept by **Menefides**, founded by Dhanancheyan, for The Vibe’s management in T. Nagar, Chennai. The single-page experience uses Next.js App Router, TypeScript, Tailwind CSS, Lucide and CSS motion. The production build exports static files.

## Present the website

Use Node.js 22 or newer. The presentation package includes the built `out/` directory and a dependency-free preview server. From the extracted package run:

```sh
node scripts/preview.mjs
```

Open **http://127.0.0.1:4173** on the presentation computer. Press Ctrl+C to stop the server. The gallery, mobile navigation and bundled artwork work without an internet connection. Zomato, Google Maps, the Menefides link and online stock photographs require internet access. Calling uses the device’s phone handler.

## Develop and check

From the project directory run:

```sh
npm ci
npm run dev
```

Use the address printed by Next.js. To validate and preview the export:

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Replace temporary imagery

1. Obtain online-display permission from the venue and photographer. Record the owner, permitted use, duration and required credits in [IMAGE-SOURCES.md](IMAGE-SOURCES.md).
2. Place 720, 1280 and 1920 pixel-wide JPEG variants for each of `hero`, `lounge`, `kitchen`, `cocktail` and `music` in `public/images/`. Use names such as `hero-720.jpg` and preserve the original aspect ratio.
3. Update dimensions, alt text, photographer and source in `data/photos.json`. Update the gallery credits, captions and local artwork fallback to match the new rights and subjects.
4. Set `NEXT_PUBLIC_LOCAL_PHOTOS=1` in `.env.local`, rebuild and inspect the wide and mobile crops. To prepare licensed stock variants on a connected computer, use `node scripts/prepare-photos.mjs` in place of step 2.

The default build requests the licensed Pexels photos as they enter view. Each slot displays a bundled concept illustration until its photograph is available. No venue-listing photographs are bundled.

The visible independent-concept notice and root `noindex, nofollow` metadata must stay in place until management approves official use. Reservations and menu details link to Zomato. The demo collects no bookings or guest information.

## Research

[Zomato’s venue listing](https://www.zomato.com/chennai/the-vibe-t-nagar/photos), [menu](https://www.zomato.com/chennai/the-vibe-t-nagar/menu) and [booking page](https://www.zomato.com/chennai/the-vibe-t-nagar/book) identify the address, phone, categories and reservation provider. [District](https://www.district.in/dining/chennai/the-vibe-t-nagar) describes live music. [Swiggy Dineout](https://www.swiggy.com/restaurants/the-vibe-thyagaraya-nagar-chennai-983180/dineout) corroborates the dining categories. The [EazyDiner page](https://www.eazydiner.com/chennai/the-vibe-t-nagar-chennai-699928) returned HTTP 403. Indexed interior-image references and the supplied brief informed the arches, geometric floor and lighting. No future event dates or opening hours were confirmed for publication.
