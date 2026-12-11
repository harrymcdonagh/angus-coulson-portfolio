# Placeholder notes

These items are still placeholders or unconfirmed. Everything else on the page is real content.

---

## Logos (3 still needed)

Done: Untapped, High Performance and HP Business are in `public/logos/`. They were trimmed from the originals in `public/images/logos/`. High Performance clips show the white icon (`high-performance-icon-white.png`) on an ink chip in the hero stats card, and the full logos are used everywhere else, including as the clip library titles.

Still needed. Put each file in `public/logos/`, where the site picks it up at build time with no code change. SVG is preferred, and PNG or WebP also work. Use the dark or full-colour version, because they sit on white tiles.

| File | Used in |
|---|---|
| `the-times.svg` | Logo band |
| `daily-mail-sport.svg` | Logo band |
| `the-spurs-web.svg` | Logo band |

## The Times feature

In `app/data/content.ts`, under `timesFeature`:
- **Headline:** currently `[Bylined feature headline]`
- **Standfirst:** currently `[One-line standfirst for the Times feature]`
- **Link:** currently none. The card isn't clickable until a URL is added.
- **Image:** see below.

## Article images (3)

These are currently coloured placeholder tiles. Add the files to `public/images/articles/` and set `image` in `app/data/content.ts`. Real images show in greyscale and turn to colour on hover.

| Article | Suggested size |
|---|---|
| The Times feature | 1600×900 (16:9) |
| Daily Mail: World Cup-winning captain in Uzbekistan… | 1200×600 (2:1) |
| Daily Mail: Morgan Rogers earns a spot in attack… | 1200×600 (2:1) |

## Untapped clips

Five Untapped clips are on the site (`untapped-2` … `untapped-6`), with **no titles and no view counts** yet. To add them, set `title`, `views` and `display` on each Untapped entry in `app/data/clips.ts`. A clip with enough views would also join the hero carousel's top five.

## Dates

The Spurs Web articles show "2026" only. Exact dates (month and year) are needed.

## Copy to confirm

- "My top 11 clips alone have **21M+ views**." This is derived from the clip data (21,209,000 across 11 clips).
- The LinkedIn URL used is `linkedin.com/in/angus-coulson-34701435b`, which the old site used. The design file had `linkedin.com/in/angus-coulson`.

## Open Graph image

The social share image is `/images/at-work.jpeg` (1170×826). A dedicated 1200×630 `og-image.jpg` would crop better.
