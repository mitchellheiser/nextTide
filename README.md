# nextTide Digital

Portfolio and agency site. Next.js 15 (App Router), TypeScript, Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Generate the Gold Coast map (once)

```bash
npm run topo
```

This downloads real elevation and seafloor depth tiles for the Gold Coast (AWS Terrain Tiles), traces contour lines and writes `src/content/gold-coast-topo.json`. Commit that file; the site doesn't fetch anything at runtime. Until you run it, the hero shows generated placeholder contours.

- Reframe the map: edit `CONFIG.bbox` in `scripts/generate-topo.mjs`.
- More detail: `TOPO_ZOOM=12 npm run topo` (larger file; aim to keep it under ~250 KB).
- Change contour intervals: `landLevels` and `seaLevels` in the same config.

## Where things are

| What | File |
| --- | --- |
| All copy, projects, experience, stack | `src/content/site.ts` |
| Colours and fonts | `src/app/globals.css` (`@theme` block) and `src/app/layout.tsx` |
| Hero map | `src/components/ChartContours.tsx`, data in `src/content/gold-coast-topo.json` |
| Home page sections | `src/components/Sections.tsx` |
| Case study pages | `src/app/work/[slug]/page.tsx` (one per project in `site.ts`) |
| Contact form | `src/components/Contact.tsx` → `src/app/api/contact/route.ts` |

Search the project for `TODO` to find everything that needs your real details.

## Before going live

1. **Fill in the TODOs** in `src/content/site.ts`: email, LinkedIn, GitHub, availability line, job dates.
2. **Check what you can say about work projects.** The Village Roadshow case studies describe internal work. Confirm with your manager what's OK to publish, and add real outcomes (launch dates, performance numbers) where you can.
3. **Add your CV** as `public/mitchell-cv.pdf` (or change `cvUrl`).
4. **Add screenshots** to `public/work/<slug>.jpg` and set `image` on each project.
5. **Set your domain** in `layout.tsx`, `sitemap.ts` and `robots.ts`.
6. **Wire up the contact form:** create a Resend account, verify your domain, then set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (see `.env.example`). Until then, submissions are logged to the server console.
7. **Add your ABN** in `Footer.tsx`.

## Deploy

Push to GitHub and import into Vercel. Add the two env vars in the Vercel project settings.

## Design notes

The look is a nautical chart: pale chart-water background, depth contours, italic soundings, and chart magenta for annotations and accents (it's the colour real charts use for notes). The contours drawing in on page load is the only ambient animation, and it switches off for people who prefer reduced motion.

- Display: Bricolage Grotesque
- Body: Atkinson Hyperlegible
- Palette: water `#e3edf1`, shoal `#c6dbe5`, deep `#7fa4ba`, ink `#0f2436`, land `#f0e2b6`, magenta `#a8126a`
