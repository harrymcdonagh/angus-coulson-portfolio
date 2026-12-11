# Angus Coulson — Social producer portfolio

Portfolio for Angus Coulson, social producer for podcasts and sport. It leads with short-form clips and their view counts, and keeps his long-form writing and radio packages.

Design: **"Colour Pop — Blue" (B2++)**, a neo-brutalist look with a cream page, a blue palette, sun yellow as the single warm accent, thick ink borders and hard offset shadows. The approved reference files live in `design/` (`b2pp-design.html` for desktop, `b2pp-phone.html` for phone). They're for reference only and are never served.

Built with **Next.js 16** (App Router), **React 19**, **TypeScript**, **Tailwind CSS v4**, `lucide-react` and `motion`. Fully static, with no environment variables.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

> **Windows note:** run commands from the folder's real path casing (`D:\Projects\…`). Building from a differently cased path (`D:\PROJECTS\…`) makes Node load Next.js twice, and prerendering fails with "Expected workUnitAsyncStorage to have a store".

## Deployment

Deploys on Vercel as a static Next.js site. Push to GitHub, and Vercel builds each branch as a preview.

---

## Where things live

| What | Where |
|---|---|
| Design tokens (colours, shadows, easing), base styles, `press` / `zoom-frame` utilities | `app/globals.css` |
| Fonts (Bricolage Grotesque, Inter), metadata, Open Graph | `app/layout.tsx` |
| Page composition | `app/page.tsx` |
| **Clip data**: titles, views, platforms, files. Totals are derived from it. | `app/data/clips.ts` |
| Writing, experience, education, skills, radio tracks, contact | `app/data/content.ts` |
| Brand list and logo lookup | `app/data/brands.ts` |
| Section components | `app/components/` |
| One-player-at-a-time coordination (hero, tiles, radio) | `app/lib/playback.ts` |
| Clip videos: 540×960 web encodes for tiles and the hero | `public/clips/` |
| Original 720×1280 clips for the expanded player | `public/clips/hd/` |
| Poster frames | `public/clips/posters/` |

### Adding or changing a clip

1. Encode it: `ffmpeg -i in.mp4 -vf scale=540:960 -c:v libx264 -crf 26 -preset veryfast -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 128k public/clips/<slug>.mp4`
2. Copy the original into the HD folder without re-encoding: `ffmpeg -i in.mp4 -map 0 -c copy -map_metadata -1 -movflags +faststart public/clips/hd/<slug>.mp4`
3. Make the poster: `ffmpeg -ss 1 -i public/clips/<slug>.mp4 -frames:v 1 -q:v 4 public/clips/posters/<slug>.jpg`
4. Add an entry to `clips` in `app/data/clips.ts`. The hero carousel always shows the top five by views, and the show totals update automatically.

Raw source videos go in `public/vids/`, which is git-ignored.

### Logos

Drop a file named `public/logos/<id>.svg` (or `.png` / `.webp`) and it replaces the dashed placeholder at the next build. The ids are `untapped`, `high-performance`, `hp-business`, `the-times`, `daily-mail-sport` and `the-spurs-web`. See `PLACEHOLDER_NOTES.md`.

The full logos (`<id>.png`) appear in the logo band and as the clip library titles. A white icon named `<id>-icon-white.png` takes priority in the hero stats card, where it sits on an ink chip. High Performance has one.

---

## Design review (Impeccable)

`PRODUCT.md` and `DESIGN.md` are the design context for [Impeccable](https://github.com/pbakaus/impeccable). The locked decisions are listed under **Do's and Don'ts** in `DESIGN.md`. Run the detector with:

```bash
.claude/skills/impeccable/scripts/impeccable detect --json app/
.claude/skills/impeccable/scripts/impeccable detect --json http://localhost:3210/ --viewport 390x844
```

Waivers in `.impeccable/config.json`, each a locked decision from the build brief:

| Rule | Why it's waived |
|---|---|
| `hard-offset-shadow` (whole rule) | Locked: the neo-brutalist look uses hard offset shadows with no blur. |
| `overused-font` = Inter | The brief specifies Inter for body text, paired with Bricolage Grotesque. |
| `cream-palette` (page scan) | Locked: cream page background. |
| `nested-cards` (page scan) | Approved design: the featured article card frames its image in a bordered tile. |

The page-scan waivers are scoped to `http://localhost:3210/`. If you scan on another port, they won't apply until you re-add them.

Raw radio WAVs were re-encoded to 128 kbps AAC (`.m4a`, about 2.5 MB each, down from 27 MB). The originals are in git history and in the git-ignored `public/vids/radio/`.
