# The Vibe Restobar

An independent website concept by **Menefides**, founded by Dhanancheyan, for The Vibe’s management in T. Nagar, Chennai. The single-page experience uses Next.js App Router, TypeScript, Tailwind CSS, Lucide and CSS motion. The production build exports static files.

## Deploy to Vercel

From this directory (the one containing `vercel.json` and `package.json`), run `npx vercel` to sign in, link a project and create a preview deployment. Use `.` when asked for the code directory. After reviewing the preview, run `npx vercel --prod` to publish it.

For Git-based deployment, import the repository containing this frontend's source. Select the directory containing `vercel.json` as the Root Directory. The configuration selects static hosting, installs locked dependencies with `npm ci`, builds with `npm run build`, and publishes `out/`. No environment variables are required for the included artwork.

## Present the website

Use Node.js 22 or newer. The presentation package includes the built `out/` directory and a dependency-free preview server. From the extracted package run:

```sh
node scripts/preview.mjs
```

Open **http://127.0.0.1:4173** on the presentation computer. Press Ctrl+C to stop the server. All images, the gallery and mobile navigation work offline. Zomato, Google Maps and the Menefides link require internet access. Calling uses the device’s phone handler.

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

The default build serves the five original WebP illustrations from `public/images/` in every section and gallery view. The hero has three responsive sizes. Optional JPEG replacements are also served locally.

The visible independent-concept notice and root `noindex, nofollow` metadata must stay in place until management approves official use. Reservations and menu details link to Zomato. The demo collects no bookings or guest information.

## Research

[Zomato’s venue listing](https://www.zomato.com/chennai/the-vibe-t-nagar/photos), [menu](https://www.zomato.com/chennai/the-vibe-t-nagar/menu) and [booking page](https://www.zomato.com/chennai/the-vibe-t-nagar/book) identify the address, phone, categories and reservation provider. [District](https://www.district.in/dining/chennai/the-vibe-t-nagar) describes live music. [Swiggy Dineout](https://www.swiggy.com/restaurants/the-vibe-thyagaraya-nagar-chennai-983180/dineout) corroborates the dining categories. The [EazyDiner page](https://www.eazydiner.com/chennai/the-vibe-t-nagar-chennai-699928) returned HTTP 403. Indexed interior-image references and the supplied brief informed the arches, geometric floor and lighting. No future event dates or opening hours were confirmed for publication.
