# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Companies looking for a social media producer: podcast teams, media and sports publishers, brands and agencies. The audience is deliberately broad, so the site isn't limited to "clippers". Visitors are hiring, and they come to judge whether Angus can make short-form content that performs. Recruiters and editors reviewing applications for social or journalism roles use it the same way.

## Product Purpose

A one-page portfolio for Angus Coulson, a social producer (short-form video for podcasts) and sports journalist. It leads with his short-form clips and their view counts, then backs them up with long-form writing, radio packages and experience.

Success means **both** of these, equally:
- **Enquiries**: the visitor emails Angus or messages him on LinkedIn.
- **CV downloads**: for job applications.

## Positioning

Proof over claims. The work plays on the page and real view figures sit beside each clip: 21,209,000 views across his top 11 clips, and his first two months on High Performance's socials were the two biggest in the brand's history. A journalism background (The Times, Daily Mail Sport) sits underneath the social work.

## Operating Context

Visitors arrive from a link: an email, an application, LinkedIn or a DM. Many are on a phone. They watch a clip or two, scan the numbers and outlets, and decide whether to get in touch or download the CV.

## Capabilities and Constraints

- Next.js 16 (App Router), React 19, TypeScript, Tailwind v4, `lucide-react`, `motion`. Fully static on Vercel, with no environment variables.
- Clip videos are self-hosted in `public/clips/` (about 64 MB, 540×960 H.264). All clip data and view totals come from `app/data/clips.ts`.
- One player at a time across the hero carousel, the clip tiles and the radio player.
- **Undecided or missing** (don't fabricate): logos for all six brands, the Times feature headline, standfirst, link and image, Daily Mail article images, Untapped clip titles and view counts, and exact Spurs Web article dates.

## Brand Commitments

- Name: Angus Coulson. Contact: anguscoulson1@gmail.com and LinkedIn (`/in/angus-coulson-34701435b`).
- Fixed wording: the h1 "Social producer for podcasts and sport" and the "21M+ views" phrasing.
- Shows are always presented in this order: Untapped with Spencer Matthews, The High Performance Podcast, High Performance Business.

## Evidence on Hand

- 16 clips with posters (`public/clips/`). View figures for the 11 High Performance and HP Business clips are in `app/data/clips.ts`.
- Three radio packages (`public/*.mp3`, `public/*.wav`).
- Portrait (`public/images/profile.jpg`), on-location photo (`public/images/at-work.jpeg`) and CV (`public/cv.pdf`).
- Links to published articles (Daily Mail Sport, The Spurs Web, Concrete UEA, UEA Journalism).
- No testimonials. Don't invent any.

## Product Principles

1. The work leads. Clips and their numbers come before any claim about them.
2. Every figure is real and traceable to the clip data. Never round up or invent.
3. Getting in touch and downloading the CV are always one step away.
4. Phone visitors get a layout designed for the phone, with the clips in the first screen.

## Accessibility & Inclusion

WCAG 2.2 AA. Text contrast at least 4.5:1, tap targets at least 44px, full keyboard operation (including the carousel and the audio seek), captions on the clips themselves, and `prefers-reduced-motion` respected: no autoplay and no count-up.
