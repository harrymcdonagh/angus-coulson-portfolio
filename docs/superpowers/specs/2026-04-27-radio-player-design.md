# Radio Reports Player — Design Spec
**Date:** 2026-04-27
**Status:** Approved

---

## Overview

Add a "Radio Reports" section to the portfolio where visitors can play three audio packages produced during Angus's postgraduate broadcast journalism study. The section features a featured player with a reactive audio visualiser and a track switcher.

---

## Audio Assets

Files already placed in `public/`:

| Track title | File | Format |
|---|---|---|
| Cost of Living | `cost of living package radio.mp3` | MP3 |
| Mental Health | `mental health radio package.wav` | WAV |
| Social Media | `social media radio package.wav` | WAV |

Filenames contain spaces — they must be URL-encoded in `src` attributes (e.g. `cost%20of%20living%20package%20radio.mp3`).

---

## Architecture

- New client component: `app/components/RadioPlayer.tsx` (`'use client'`)
- `app/page.tsx` remains a server component and simply imports `<RadioPlayer />`
- No new dependencies — uses the browser Web Audio API (`AudioContext`, `AnalyserNode`) and React hooks only
- Tailwind utility classes + existing CSS custom properties exclusively; no new variables introduced

---

## Section Placement

Inserted between the existing "Additional Work" (03) and "Contact" sections. Renumbered:

| # | Section |
|---|---|
| 01 | About |
| 02 | Published Work |
| 03 | Additional Work |
| **04** | **Radio Reports** ← new |
| **05** | **Contact** ← renumbered |

The Navigation component requires no changes — it links to `#contact` by anchor, not by section number. Only the visual `section-num` span in the Contact section header changes from `04` to `05`.

---

## Section Header

Follows the existing pattern used throughout the page:

```
[04]  ─────────────────  RADIO REPORTS  ─────────────────
```

Using `section-num` span, flex horizontal rules, and uppercase tracking label — identical markup to all other sections.

Section heading (Playfair Display, bold): **"Listen to the reports"**
Subheading (muted): *"Radio packages produced during postgraduate broadcast journalism study."*

---

## Player Layout

### Featured Player Card

Background: `--surface` (`#141414`), border: `1px solid --border`.

**Header:**
- "● Now Playing" label — accent red, 9px, spaced uppercase
- Track title — Playfair Display, 22px bold, cream
- Subtitle — "Radio Package · UEA Journalism", 10px muted

**Visualiser:**
- 24 vertical bars, symmetric (grow from centre both up and down)
- Driven by real-time `AnalyserNode` frequency data via `requestAnimationFrame` when playing
- When paused or stopped: bars collapse to a flat 2px idle state with a CSS transition
- Bar colour: `--accent` (`#c5362b`); bar width: 6px; gap: 3px; container height: 40px

**Progress bar:**
- 2px height, full width, `--border` background
- Red fill (`--accent`) representing `currentTime / duration`
- Clickable to seek: click position mapped to time offset

**Time display:**
- Row below progress bar: elapsed left, total right
- Format: `m:ss`, 9px muted text

**Controls:**
- Skip-back button (⏮): 32px circle, `--border-light` border, muted icon — resets current track to 0:00; if already at start, switches to previous track
- Play/Pause button (▶/⏸): 42px filled circle, `--accent` background, white icon
- Skip-next button (⏭): same style as skip-back — switches to next track and auto-plays

### Track Switcher

Sits flush below the player card (no gap), full width, `border: 1px solid --border`, `border-top: none`.

Three equal-width buttons:
- **Active:** `--accent` background, white title text
- **Idle:** `#0f0f0f` background, muted title text; hover lightens to `--surface`
- Each button displays track title only (no format label)
- Clicking an idle track: switches active track, resets time, auto-plays

Track order: Cost of Living → Mental Health → Social Media (left to right).

---

## Web Audio API Integration

```
AudioContext
  └── MediaElementSource (wraps the <audio> element)
        └── AnalyserNode (fftSize: 256 → 128 frequency bins)
              └── AudioContext.destination
```

- `AudioContext` created once on first user interaction (required by browser autoplay policy)
- `AnalyserNode.getByteFrequencyData()` called each animation frame; 24 evenly-spaced bins sampled across the lower frequency range (indices 0–60 of 128, where vocal/speech content lives)
- Each bar height: `(binValue / 255) * maxBarHeight` — clamped to a minimum of 2px so bars never fully disappear while playing
- Animation loop started on play, cancelled on pause via `cancelAnimationFrame`

---

## State

All state lives inside `RadioPlayer.tsx`:

| State | Type | Description |
|---|---|---|
| `activeTrack` | `number` (0–2) | Index of currently selected track |
| `isPlaying` | `boolean` | Play/pause |
| `currentTime` | `number` | Seconds elapsed |
| `duration` | `number` | Track duration in seconds |
| `barHeights` | `number[]` (24) | Heights in px fed to visualiser bars |

---

## Error Handling

- If a file fails to load (`onError`): display a small inline error message beneath the player ("Unable to load audio") — no crash
- Web Audio API unsupported (very rare): visualiser omitted, player controls still fully functional
- `AudioContext` suspended (autoplay policy): resumed on first play button click

---

## Accessibility

- Play/pause button: `aria-label` toggled between `"Play"` and `"Pause"`
- Skip buttons: `aria-label="Previous track"` / `aria-label="Next track"`
- Track switcher buttons: `aria-label="Play [Track Title]"`, `aria-pressed` on active track
- Progress bar: keyboard-unfocusable (seek-by-click only) — acceptable for a portfolio context

---

## Files Changed

| File | Change |
|---|---|
| `app/components/RadioPlayer.tsx` | New client component |
| `app/page.tsx` | Import `<RadioPlayer />`, insert section, renumber Contact to 05 |

