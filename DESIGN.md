---
name: Angus Coulson — Colour Pop Blue
description: Neo-brutalist portfolio for a social producer, where clips and their view counts lead.
colors:
  cream: "#FFF6E9"
  ink: "#111827"
  ink-soft: "#2D3B57"
  ink-muted: "#3D4B66"
  cornflower: "#6FA0FF"
  royal: "#1F4FD8"
  sky: "#B5DCFF"
  sun: "#FFD66B"
  aqua: "#7FE0D0"
  divider: "#EDE3D3"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Inter, sans-serif"
    fontSize: "52px"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, Inter, sans-serif"
    fontSize: "60px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Bricolage Grotesque, Inter, sans-serif"
    fontSize: "36px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  stat:
    fontFamily: "Bricolage Grotesque, Inter, sans-serif"
    fontSize: "88px"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  lead:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.3
  display-phone:
    fontFamily: "Bricolage Grotesque, Inter, sans-serif"
    fontSize: "40px"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  menu-link:
    fontFamily: "Bricolage Grotesque, Inter, sans-serif"
    fontSize: "44px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  feature-headline:
    fontFamily: "Bricolage Grotesque, Inter, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  stat-box:
    fontFamily: "Bricolage Grotesque, Inter, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.2
    fontFeature: "tnum"
  card-title:
    fontFamily: "Bricolage Grotesque, Inter, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  email-phone:
    fontFamily: "Bricolage Grotesque, Inter, sans-serif"
    fontSize: "25px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "Bricolage Grotesque, Inter, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.2
  track-title-phone:
    fontFamily: "Bricolage Grotesque, Inter, sans-serif"
    fontSize: "19px"
    fontWeight: 800
    lineHeight: 1.2
  lead-phone:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  pill: "999px"
  control: "14px"
  small: "18px"
  tile: "20px"
  card: "28px"
  block: "36px"
  phone: "34px"
spacing:
  gutter-phone: "20px"
  gutter-desktop: "40px"
  block-pad: "32px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.cornflower}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "16px 26px"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "16px 26px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px"
  show-block:
    backgroundColor: "{colors.cornflower}"
    textColor: "{colors.ink}"
    rounded: "{rounded.block}"
    padding: "32px"
  view-badge:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 10px"
---

# Design System: Angus Coulson — Colour Pop Blue

## Overview

**Creative North Star: "The Clip Board"**

The page is a bright pinboard of work. Every clip, stat and article sits on its own chunky card with a thick ink outline and a hard offset shadow, as if it had been pinned to a board. The numbers are the headlines: view counts are set as large as the section titles, so a visitor reads "4.1M" before any sentence about it.

Colour sorts things rather than decorating them. Each show block takes one colour from the blue family, cream holds the page together, and sun yellow appears only where the eye should land first. Motion is physical and brief: things lift when you point at them and press when you click, and nothing fades or slides in on scroll.

The visual decisions are locked (see Do's and Don'ts). Reviews refine inside this system and never redirect it.

**Key Characteristics:**
- Cream page, a blue palette, and sun yellow as the single warm accent.
- 2.5px ink borders and hard offset shadows with no blur, everywhere.
- Big tabular numerals: view counts are typeset like headlines.
- Clips appear in 9:16 phone shapes, with titles under the tiles.
- A dedicated phone layout, not a squashed desktop.

## Colors

A cool blue family on warm cream, with one hot accent. No violet, no lavender, and no plain greys.

### Primary
- **Cornflower** (#6FA0FF): primary buttons, the High Performance block, the "Now" timeline dot, the hero phone ground.
- **Royal** (#1F4FD8): the logo band, the radio card and the footer. Text on it is white. It's also the focus ring colour on light surfaces.
- **Sky** (#B5DCFF): the HP Business block, the Experience side panel, the "long form" label.

### Secondary
- **Sun** (#FFD66B): the single warm accent. It's used for the "podcasts" highlight, the featured article card, the radio play button, the experience stat boxes, the list arrows, the text selection, and the focus ring on royal surfaces.
- **Aqua** (#7FE0D0): the Untapped block, the "Now" chip and the article image ground.

### Neutral
- **Cream** (#FFF6E9): the page background, the tracklist panel and placeholder fills.
- **Ink** (#111827): text, every border and every shadow.
- **Ink Soft** (#2D3B57): secondary text. It's navy-tinted and never a plain grey.
- **Ink Muted** (#3D4B66): tertiary text and dates.
- **Divider** (#EDE3D3): hairlines between list rows on white.

**The One Warm Thing Rule.** Sun is the only warm colour. If two sun elements compete in one view, one of them is wrong.

**The No Grey Rule.** Secondary text is navy-tinted (ink-soft or ink-muted). Never use a neutral grey, and never drop below 4.5:1 contrast.

## Typography

**Display font:** Bricolage Grotesque (600, 800), a chunky grotesque with optical sizing, for headings and every number.
**Body font:** Inter (400–700) for reading text, labels and metadata.

### Hierarchy
- **Display** (800, 52px desktop / 40px phone, 1.04, −0.04em): the h1 only.
- **Headline** (800, 60px / 36px, 1.05, −0.04em): section h2s, sometimes with a pill label ("short form", "long form").
- **Title** (800, 36px / 24px, 1.15, −0.03em): show-block and timeline h3s.
- **Stat** (800, 88px hero / 52px blocks, 0.9–1, −0.04em, tabular): view counts and totals.
- **Lead** (400, 20px / 17px, 1.55, ink-soft): the hero intro.
- **Body** (400–500, 15px, 1.55): bullets and standfirsts.
- **Label** (700–800, 12–13px): metadata, badges and outlet · date lines.
- **Supporting steps** (all from the approved reference files):
  - The phone menu links (44px).
  - The phone display and stat size (40px).
  - The featured article headline (34px).
  - Stat boxes (30px).
  - Timeline and radio titles (26px).
  - The phone footer email (25px).
  - Panel and wordmark titles (22px).
  - The phone track title (19px).
  - The phone lead and logo-band title (17px).

**The Tabular Rule.** Every view count, stat, time and duration uses `font-variant-numeric: tabular-nums`.

**The Tracking Floor Rule.** Letter-spacing never goes tighter than −0.04em.

## Layout

- Content is capped at 1200px with 40px gutters on desktop and 20px on phones.
- The phone layout matches the 390px reference. The desktop layout matches the 1440px reference at 1280px and up. Between them, flex-basis wrapping blends the two (the hero goes two-column at about 1170px).
- Breakpoints (Tailwind): `md` 768px switches from the phone structure to the desktop structure. `lg` 1024px switches the nav bar to the desktop pill nav.
- Spacing is generous between sections (72–96px on desktop, 40–56px on phones) and tight inside cards (12–24px gaps).
- On phones, clip rows scroll horizontally with scroll snap (132px tiles, `scroll-padding-inline: 20px`), and the next tile peeks in. Nothing else scrolls sideways at 320px.

## Elevation & Depth

Depth comes from structural, hard shadows that are offset down and right, in ink, with no blur.

**Shadow vocabulary:**
- `3px 3px 0 #111827`: the phone menu button and phone play button.
- `4px 4px 0 #111827`: buttons and compact phone cards.
- `5px 5px 0 #111827`: phone cards and blocks.
- `6px 6px 0 #111827`: medium cards (stats card, Daily Mail cards).
- `8px 8px 0 #111827`: big blocks (show blocks, the featured article card, radio card, hero phone, side panel, footer photo).

**The Lift Rule.** Interactive cards and buttons lift 2px up-left on hover while their shadow grows by 2px. On press they move 2px down-right and the shadow shrinks to 1px. Use 150–250ms with an exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`).

**The Flat-Tile Rule.** Clip tiles, logo tiles, chips and tracklist rows carry borders but no shadow. Shadows are reserved for containers and buttons.

## Shapes

- Borders are 2.5px solid ink, or 2px on small controls (arrows, chips, badges, tracklist rows, phone tiles). Placeholders use dashed borders.
- Radii run from pills (999px) on buttons, chips and badges, through 14–20px on controls and tiles, to 28–36px on cards and blocks. The hero phone uses 34px.
- Clips are always 9:16. The hero's neighbouring clips tilt ±8° (±7° on phones) behind the active one.

## Components

**Buttons:** pill-shaped, 2.5px ink border, 4px shadow, lift and press. Primary is cornflower, secondary is white, and the radio play button is a sun circle. Icon-only controls (carousel arrows, prev/next track) are white, 44–48px, and turn sun on hover.

**Hero carousel (signature):** a 9:16 phone frame (3px border, 34px radius, 8px shadow) on a royal backdrop, with tilted neighbours on both sides, in an infinite loop. Two small round arrows sit centred under it, with no dots. The active clip plays muted inline, and tapping toggles sound. Beside it, the stats card shows the show logo, clip title, a big count-up view figure, and the full count with platforms.

**Show block:** a colour slab (aqua, cornflower or sky) with a 36px radius and an 8px shadow. The header has the show name, a role line and a big stat with its label. Below it sits a grid of clip tiles (rows on phones).

**Clip tile:** a 9:16 poster with a white view badge at the bottom left and a centred play disc. The title sits under the tile and is a real title, not a caption.

**Expanded player (signature):** clicking a tile lifts its frame out of the grid into a large 9:16 player. It uses a shared-layout spring, so the frame grows from the tile and shrinks back into it. The page dims (ink at 85%), the empty slot keeps a dashed outline, and the player plays the original 720×1280 file with sound and controls. It has a 3px ink border, a 28px radius and an 8px hard shadow, with the title and full view count in white underneath. Escape, the backdrop or the close button closes it, and focus returns to the tile. Under reduced motion it opens without the grow animation.

**Writing:** the featured article is a sun card. Every card and row leads with the publication logo, then the outlet and date, then the title.  the Daily Mail cards are white with image tiles (compact rows with 96px thumbnails on phones), and the "More writing" list is a white card with divider rows and sun arrow squares.

**Radio player:** a royal card with a sun play button, a "Now playing · n of 3" title, a white waveform that doubles as a keyboard-operable seek slider, prev/next controls and volume, plus a cream tracklist where the active row is ink.

**Navigation:** on desktop, a white pill bar with the links and a "Download CV" pill. On phones and tablets, a sticky cream bar with a 48px menu button that opens a full-screen royal menu.

**Focus:** a 3px royal outline with a 3px offset. On royal surfaces it switches to sun.

## Do's and Don'ts

### Do:
- **Do** keep the cream background, the blue palette and sun as the single warm accent. *(Locked.)*
- **Do** keep the neo-brutalist look: 2.5px ink borders and hard offset shadows. *(Locked.)*
- **Do** keep the hero carousel to the top 5 clips by views, in an infinite loop, with tilted neighbours peeking on both sides. *(Locked.)*
- **Do** keep the small arrows under the carousel, with no dots. *(Locked.)*
- **Do** show the show logo in the hero stats card, with no clip counter and no percentage of views. *(Locked.)*
- **Do** keep "Social producer for podcasts and sport" as the h1 and the "21M+ views" phrasing. *(Locked.)*
- **Do** keep clip titles under the clip tiles. They're titles, not captions. *(Locked.)*
- **Do** keep the show blocks in this order: Untapped, High Performance, HP Business. *(Locked.)*
- **Do** derive every view total from `app/data/clips.ts`.
- **Do** respect `prefers-reduced-motion`: no autoplay and no count-up.

### Don't:
- **Don't** introduce violet, lavender or neutral greys. *(Locked.)*
- **Don't** add fade-in-on-scroll, parallax or blurred or soft shadows.
- **Don't** auto-advance the carousel on a timer; it moves on only when the playing clip ends.
- **Don't** let two clips (or a clip and the radio) play at once.
- **Don't** add one-off hex values in components. Use the tokens in `app/globals.css`.
- **Don't** invent figures, quotes, testimonials or links.
