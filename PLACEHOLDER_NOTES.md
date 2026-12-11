# Placeholder notes

These items are still placeholders or unconfirmed. Everything else on the page is real content.

---

## Logos: done

All seven band logos, plus the UEA logo used in the writing list, are in `public/logos/`. They were trimmed or renamed from the originals in `public/images/logos/`. High Performance clips show the white icon on an ink chip in the hero stats card. To replace a logo, drop a new `public/logos/<id>.svg|png|webp`.

## The Times feature (print)

Angus's Times feature ran in the paper, not online, so the card has no link. It carries a "Printed in The Times, not online" bubble. Still needed, in `app/data/content.ts` under `timesFeature`:
- **Headline:** currently `[Bylined feature headline]`
- **Standfirst:** currently `[One-line standfirst for the Times feature]`
- **Image:** a photo or scan of the printed page would make the strongest feature image (16:9 crop).

## Article images (2 still needed)

Add the files to `public/images/articles/` and set `image` (and optionally `imagePosition` for the crop) in `app/data/content.ts`.

| Article | Suggested size |
|---|---|
| Featured: Spurs Web, "Pochettino to Tudor: Ranking Tottenham's modern managers…" (`featuredArticle`) | 1600×900 (16:9) |
| The Times feature (`timesFeature`) | 1600×1000: a photo or scan of the printed page |
| ~~Daily Mail: World Cup-winning captain…~~ | Done |
| ~~Daily Mail: Morgan Rogers…~~ | Done |

## Untapped clips

Five Untapped clips are on the site (`untapped-2` … `untapped-6`), with **no titles and no view counts** yet. To add them, set `title`, `views` and `display` on each Untapped entry in `app/data/clips.ts`. A clip with enough views would also join the hero carousel's top five.

## Dates

Three older Spurs Web articles show "2026" only. Exact dates (month and year) are needed.

## Copy to confirm

- "My top 11 clips alone have **21M+ views**." This is derived from the clip data (21,209,000 across 11 clips).
- The LinkedIn URL used is `linkedin.com/in/angus-coulson-34701435b`, which the old site used. The design file had `linkedin.com/in/angus-coulson`.

## Open Graph image

The social share image is `/images/at-work.jpeg` (1170×826). A dedicated 1200×630 `og-image.jpg` would crop better.
