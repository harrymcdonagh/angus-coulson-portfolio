# Placeholder notes

These items are still placeholders or unconfirmed. Everything else on the page is real content.

---

## Logos: done

All seven band logos, plus the UEA logo used in the writing list, are in `public/logos/`. They were trimmed or renamed from the originals in `public/images/logos/`. High Performance clips show the white icon on an ink chip in the hero stats card. To replace a logo, drop a new `public/logos/<id>.svg|png|webp`.

## Article images: done

All writing cards have images in `public/images/articles/`. To change one, set `image` (and optionally `imagePosition` for the crop) in `app/data/content.ts`.

## Untapped clips

Five Untapped clips are on the site (`untapped-2` … `untapped-6`), with **no titles and no view counts** yet. To add them, set `title`, `views` and `display` on each Untapped entry in `app/data/clips.ts`. A clip with enough views would also join the hero carousel's top five.

## Copy to confirm

- "My top 11 clips alone have **21M+ views**." This is derived from the clip data (21,209,000 across 11 clips).
- The LinkedIn URL used is `linkedin.com/in/angus-coulson-34701435b`, which the old site used. The design file had `linkedin.com/in/angus-coulson`.

## Open Graph image

The social share image is `/images/at-work.jpeg` (1170×826). A dedicated 1200×630 `og-image.jpg` would crop better.
