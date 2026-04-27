# Radio Reports Player Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Radio Reports section to the portfolio with a featured audio player, reactive frequency visualiser, and three-track switcher.

**Architecture:** A single `'use client'` React component (`RadioPlayer.tsx`) manages all audio state using `useRef<HTMLAudioElement>` and the Web Audio API (`AudioContext` → `MediaElementAudioSourceNode` → `AnalyserNode`). Frequency bin data drives 24 symmetric bar heights via `requestAnimationFrame`. `page.tsx` stays a server component and simply renders `<RadioPlayer />` as a new section 04, with the existing Contact section renumbered to 05.

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Web Audio API (browser-native, no extra packages)

---

## File Map

| File | Action | Responsibility |
|---|---|---|
| `app/components/RadioPlayer.tsx` | Create | All audio logic, visualiser, UI |
| `app/page.tsx` | Modify | Insert `<RadioPlayer />`, renumber Contact 04→05 |

---

## Task 1: Static RadioPlayer shell

**Files:**
- Create: `app/components/RadioPlayer.tsx`

- [ ] **Step 1: Create the file with static UI (no behavior)**

Create `app/components/RadioPlayer.tsx` with the following content. All values are hardcoded — no state, no event handlers yet. This lets you verify the visual layout before wiring anything up.

```tsx
'use client';

const BAR_COUNT = 24;
const MIN_BAR_HEIGHT = 2;

const TRACKS = [
  { title: 'Cost of Living', src: '/cost%20of%20living%20package%20radio.mp3' },
  { title: 'Mental Health', src: '/mental%20health%20radio%20package.wav' },
  { title: 'Social Media', src: '/social%20media%20radio%20package.wav' },
];

export default function RadioPlayer() {
  const activeTrack = 0;
  const isPlaying = false;
  const currentTime = 0;
  const duration = 0;
  const barHeights = Array(BAR_COUNT).fill(MIN_BAR_HEIGHT);

  const formatTime = (s: number) => {
    if (!isFinite(s) || isNaN(s)) return '0:00';
    return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`;
  };

  return (
    <section id="radio" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section masthead */}
        <div className="flex items-center gap-4 mb-6">
          <span className="section-num">04</span>
          <div className="h-px flex-1 bg-border" />
          <span className="text-[0.65rem] uppercase tracking-[0.25em] text-muted">
            Radio Reports
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] mb-4 text-cream"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Listen to the reports
        </h2>
        <p className="text-sm text-muted-light mb-14 max-w-md">
          Radio packages produced during postgraduate broadcast journalism study.
        </p>

        {/* Player card */}
        <div className="bg-surface border border-border p-7 sm:p-8">
          <p className="text-[0.6rem] uppercase tracking-[0.2em] text-accent mb-2">
            ● Now Playing
          </p>
          <h3
            className="text-2xl font-bold text-cream mb-1"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {TRACKS[activeTrack].title}
          </h3>
          <p className="text-[0.65rem] uppercase tracking-[0.15em] text-muted mb-5">
            Radio Package · UEA Journalism
          </p>

          {/* Visualiser bars */}
          <div className="flex items-center gap-[3px] h-10 mb-4">
            {barHeights.map((h, i) => (
              <div
                key={i}
                className="bg-accent flex-shrink-0 rounded-[1px] transition-[height] duration-75"
                style={{ width: '6px', height: `${h}px` }}
              />
            ))}
          </div>

          {/* Progress bar */}
          <div className="h-[2px] bg-border mb-1.5 cursor-pointer">
            <div
              className="h-[2px] bg-accent"
              style={{ width: duration ? `${(currentTime / duration) * 100}%` : '0%' }}
            />
          </div>
          <div className="flex justify-between text-[0.6rem] tracking-[0.1em] text-muted mb-4">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Previous track"
              className="w-8 h-8 rounded-full border border-border-light flex items-center justify-center text-muted hover:text-cream hover:border-muted transition-colors duration-200"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M1 1h1.5v4.3L10 1v10L2.5 6.7V11H1z" />
              </svg>
            </button>
            <button
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="w-[42px] h-[42px] rounded-full bg-accent hover:bg-accent-hover flex items-center justify-center text-white transition-colors duration-200"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" style={{ marginLeft: '2px' }}>
                <path d="M2 1l10 6-10 6z" />
              </svg>
            </button>
            <button
              aria-label="Next track"
              className="w-8 h-8 rounded-full border border-border-light flex items-center justify-center text-muted hover:text-cream hover:border-muted transition-colors duration-200"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M11 1h-1.5v4.3L2 1v10l7.5-4.3V11H11z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Track switcher */}
        <div className="flex border border-border border-t-0">
          {TRACKS.map((track, i) => (
            <button
              key={i}
              aria-label={`Play ${track.title}`}
              aria-pressed={i === activeTrack}
              className={`flex-1 py-4 px-3 text-center text-[0.7rem] font-bold tracking-[0.02em] transition-colors duration-200 ${
                i < TRACKS.length - 1 ? 'border-r border-border' : ''
              } ${
                i === activeTrack
                  ? 'bg-accent text-white'
                  : 'bg-[#0f0f0f] text-muted-light hover:bg-surface'
              }`}
            >
              {track.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Start dev server and verify visual layout**

```bash
npm run dev
```

Open http://localhost:3000. The Radio Reports section does not exist in `page.tsx` yet — you'll add it in Task 3. For now confirm the file compiles without TypeScript errors by checking the terminal for any build errors.

Expected: no errors in terminal.

- [ ] **Step 3: Commit the shell**

```bash
git add app/components/RadioPlayer.tsx
git commit -m "feat: add RadioPlayer static shell"
```

---

## Task 2: Wire up audio playback, track switching, and Web Audio visualiser

**Files:**
- Modify: `app/components/RadioPlayer.tsx`

Replace the entire file with the fully interactive version below. This adds all behavior in one step: `HTMLAudioElement` playback, track switching with auto-play, skip controls, seek, time display, and the Web Audio API visualiser.

- [ ] **Step 1: Replace RadioPlayer.tsx with the full interactive implementation**

```tsx
'use client';

import { useRef, useState, useEffect, useCallback } from 'react';

const BAR_COUNT = 24;
const MAX_BAR_HEIGHT = 40;
const MIN_BAR_HEIGHT = 2;
const BIN_RANGE_MAX = 60;

const TRACKS = [
  { title: 'Cost of Living', src: '/cost%20of%20living%20package%20radio.mp3' },
  { title: 'Mental Health', src: '/mental%20health%20radio%20package.wav' },
  { title: 'Social Media', src: '/social%20media%20radio%20package.wav' },
];

export default function RadioPlayer() {
  const [activeTrack, setActiveTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [barHeights, setBarHeights] = useState<number[]>(
    Array(BAR_COUNT).fill(MIN_BAR_HEIGHT)
  );
  const [loadError, setLoadError] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const rafRef = useRef<number>(0);
  const autoPlayRef = useRef(false);

  const stopVisualiser = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    setBarHeights(Array(BAR_COUNT).fill(MIN_BAR_HEIGHT));
  }, []);

  const drawBars = useCallback(() => {
    if (!analyserRef.current) return;
    const data = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(data);
    setBarHeights(
      Array.from({ length: BAR_COUNT }, (_, i) => {
        const bin = Math.floor((i / BAR_COUNT) * BIN_RANGE_MAX);
        return Math.max(MIN_BAR_HEIGHT, (data[bin] / 255) * MAX_BAR_HEIGHT);
      })
    );
    rafRef.current = requestAnimationFrame(drawBars);
  }, []);

  const initAudioGraph = useCallback(() => {
    if (!audioRef.current) return;
    if (!audioCtxRef.current) {
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.connect(ctx.destination);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
    }
    if (!sourceRef.current) {
      const source = audioCtxRef.current.createMediaElementSource(audioRef.current);
      source.connect(analyserRef.current!);
      sourceRef.current = source;
    }
  }, []);

  useEffect(() => {
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    stopVisualiser();
    setLoadError(false);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);

    const audio = new Audio(TRACKS[activeTrack].src);
    audio.preload = 'metadata';
    audioRef.current = audio;

    const onMetadata = () => {
      setDuration(audio.duration);
      if (autoPlayRef.current) {
        autoPlayRef.current = false;
        initAudioGraph();
        if (audioCtxRef.current?.state === 'suspended') {
          audioCtxRef.current.resume();
        }
        audio.play().then(() => {
          setIsPlaying(true);
          rafRef.current = requestAnimationFrame(drawBars);
        }).catch(() => {});
      }
    };
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onEnded = () => {
      setIsPlaying(false);
      stopVisualiser();
    };
    const onError = () => setLoadError(true);

    audio.addEventListener('loadedmetadata', onMetadata);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      cancelAnimationFrame(rafRef.current);
      audio.removeEventListener('loadedmetadata', onMetadata);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.src = '';
    };
  }, [activeTrack, stopVisualiser, initAudioGraph, drawBars]);

  const handlePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      stopVisualiser();
    } else {
      initAudioGraph();
      if (audioCtxRef.current?.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      audio.play().then(() => {
        setIsPlaying(true);
        rafRef.current = requestAnimationFrame(drawBars);
      }).catch(() => {});
    }
  }, [isPlaying, stopVisualiser, initAudioGraph, drawBars]);

  const handleSeek = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    audio.currentTime = ((e.clientX - rect.left) / rect.width) * duration;
  }, [duration]);

  const handleTrackSwitch = useCallback((index: number) => {
    if (index === activeTrack) return;
    audioRef.current?.pause();
    stopVisualiser();
    autoPlayRef.current = true;
    setActiveTrack(index);
  }, [activeTrack, stopVisualiser]);

  const handleSkipBack = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.currentTime > 2) {
      audio.currentTime = 0;
    } else {
      audio.pause();
      stopVisualiser();
      autoPlayRef.current = isPlaying;
      setActiveTrack(i => (i - 1 + TRACKS.length) % TRACKS.length);
    }
  }, [isPlaying, stopVisualiser]);

  const handleSkipNext = useCallback(() => {
    audioRef.current?.pause();
    stopVisualiser();
    autoPlayRef.current = isPlaying;
    setActiveTrack(i => (i + 1) % TRACKS.length);
  }, [isPlaying, stopVisualiser]);

  const formatTime = (s: number) => {
    if (!isFinite(s) || isNaN(s)) return '0:00';
    return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`;
  };

  return (
    <section id="radio" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section masthead */}
        <div className="flex items-center gap-4 mb-6">
          <span className="section-num">04</span>
          <div className="h-px flex-1 bg-border" />
          <span className="text-[0.65rem] uppercase tracking-[0.25em] text-muted">
            Radio Reports
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] mb-4 text-cream"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Listen to the reports
        </h2>
        <p className="text-sm text-muted-light mb-14 max-w-md">
          Radio packages produced during postgraduate broadcast journalism study.
        </p>

        {/* Player card */}
        <div className="bg-surface border border-border p-7 sm:p-8">
          <p className="text-[0.6rem] uppercase tracking-[0.2em] text-accent mb-2">
            ● Now Playing
          </p>
          <h3
            className="text-2xl font-bold text-cream mb-1"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {TRACKS[activeTrack].title}
          </h3>
          <p className="text-[0.65rem] uppercase tracking-[0.15em] text-muted mb-5">
            Radio Package · UEA Journalism
          </p>

          {/* Visualiser bars */}
          <div className="flex items-center gap-[3px] h-10 mb-4">
            {barHeights.map((h, i) => (
              <div
                key={i}
                className="bg-accent flex-shrink-0 rounded-[1px] transition-[height] duration-75"
                style={{ width: '6px', height: `${h}px` }}
              />
            ))}
          </div>

          {/* Progress bar */}
          <div
            className="h-[2px] bg-border mb-1.5 cursor-pointer"
            onClick={handleSeek}
          >
            <div
              className="h-[2px] bg-accent"
              style={{ width: duration ? `${(currentTime / duration) * 100}%` : '0%' }}
            />
          </div>
          <div className="flex justify-between text-[0.6rem] tracking-[0.1em] text-muted mb-4">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleSkipBack}
              aria-label="Previous track"
              className="w-8 h-8 rounded-full border border-border-light flex items-center justify-center text-muted hover:text-cream hover:border-muted transition-colors duration-200"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M1 1h1.5v4.3L10 1v10L2.5 6.7V11H1z" />
              </svg>
            </button>
            <button
              onClick={handlePlayPause}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="w-[42px] h-[42px] rounded-full bg-accent hover:bg-accent-hover flex items-center justify-center text-white transition-colors duration-200"
            >
              {isPlaying ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                  <rect x="2" y="1" width="4" height="12" />
                  <rect x="8" y="1" width="4" height="12" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" style={{ marginLeft: '2px' }}>
                  <path d="M2 1l10 6-10 6z" />
                </svg>
              )}
            </button>
            <button
              onClick={handleSkipNext}
              aria-label="Next track"
              className="w-8 h-8 rounded-full border border-border-light flex items-center justify-center text-muted hover:text-cream hover:border-muted transition-colors duration-200"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M11 1h-1.5v4.3L2 1v10l7.5-4.3V11H11z" />
              </svg>
            </button>
          </div>

          {loadError && (
            <p className="text-[0.65rem] text-accent/70 mt-3">Unable to load audio.</p>
          )}
        </div>

        {/* Track switcher */}
        <div className="flex border border-border border-t-0">
          {TRACKS.map((track, i) => (
            <button
              key={i}
              onClick={() => handleTrackSwitch(i)}
              aria-label={`Play ${track.title}`}
              aria-pressed={i === activeTrack}
              className={`flex-1 py-4 px-3 text-center text-[0.7rem] font-bold tracking-[0.02em] transition-colors duration-200 ${
                i < TRACKS.length - 1 ? 'border-r border-border' : ''
              } ${
                i === activeTrack
                  ? 'bg-accent text-white'
                  : 'bg-[#0f0f0f] text-muted-light hover:bg-surface'
              }`}
            >
              {track.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/components/RadioPlayer.tsx
git commit -m "feat: implement RadioPlayer with audio playback and visualiser"
```

---

## Task 3: Integrate RadioPlayer into page.tsx

**Files:**
- Modify: `app/page.tsx`

Two changes: (1) import and render `<RadioPlayer />` as section 04, (2) change the Contact section's `section-num` span from `04` to `05`.

- [ ] **Step 1: Add the RadioPlayer import**

At the top of `app/page.tsx`, add the import after the existing Navigation import:

```tsx
import RadioPlayer from "./components/RadioPlayer";
```

- [ ] **Step 2: Insert the RadioPlayer section**

In `app/page.tsx`, find the Contact section comment and insert `<RadioPlayer />` immediately before it:

```tsx
      {/* ============================================================ */}
      {/*  RADIO REPORTS                                               */}
      {/* ============================================================ */}
      <RadioPlayer />

      {/* ============================================================ */}
      {/*  CONTACT                                                     */}
      {/* ============================================================ */}
```

- [ ] **Step 3: Renumber the Contact section-num from 04 to 05**

Find this line in the Contact section:

```tsx
            <span className="section-num">04</span>
```

Change it to:

```tsx
            <span className="section-num">05</span>
```

- [ ] **Step 4: Verify in the browser**

With `npm run dev` running, open http://localhost:3000 and scroll to the Radio Reports section. Check:

- Section header renders with `04` number and horizontal rules matching the site's style
- Player card shows "Cost of Living" as the active track with track switcher below
- Press play — audio begins and the 24 red bars animate reactively
- Progress bar advances and time display updates
- Click a point on the progress bar — playback jumps to that position
- Press the track switcher to "Mental Health" — audio switches and auto-plays
- Skip-next and skip-back buttons cycle through tracks
- Contact section now shows `05`

- [ ] **Step 5: Commit**

```bash
git add app/page.tsx
git commit -m "feat: add Radio Reports section to page, renumber Contact to 05"
```
