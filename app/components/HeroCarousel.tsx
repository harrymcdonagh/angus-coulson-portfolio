"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { type Clip, type ShowId, formatFull } from "../data/clips";
import { claimPlayback, onPlaybackClaim } from "../lib/playback";
import CountUp from "./CountUp";
import LogoSlot from "./LogoSlot";
import type { LogoAsset } from "../data/brands";

type ShowLogos = Record<ShowId, { name: string; logo: LogoAsset | null; icon: LogoAsset | null }>;

const PLAYER_ID = "hero";

/** Hero clips start at 70% volume when the sound is turned on. */
const START_VOLUME = 0.7;

/** Where a card sits relative to the active one: -2…2 (±2 are hidden). */
function offsetOf(i: number, index: number, n: number) {
  let d = (((i - index) % n) + n) % n;
  if (d > n / 2) d -= n;
  return d;
}

/*
 * Card geometry lives in CSS custom properties so the server render is
 * already correct at every breakpoint:
 *   --aw  active width      --nw  neighbour width     --edge  neighbour inset
 * Phone (b2pp-phone): 212 / 150 / -10.  Desktop (b2pp-design): 300 / 190 / 0.
 */
const ROLE_CLASSES: Record<"prev" | "active" | "next" | "hidden-prev" | "hidden-next", string> = {
  active:
    "z-30 w-(--aw) left-[calc(50%-var(--aw)/2)] -translate-y-1/2 rotate-0 rounded-[28px] md:rounded-[34px] border-[3px] shadow-pop-6 md:shadow-pop-8",
  prev: "z-20 w-(--nw) left-(--edge) -translate-y-1/2 -rotate-7 md:-rotate-8 rounded-[22px] md:rounded-[26px] border-[2.5px] cursor-pointer",
  next: "z-20 w-(--nw) left-[calc(100%-var(--nw)-var(--edge))] -translate-y-1/2 rotate-7 md:rotate-8 rounded-[22px] md:rounded-[26px] border-[2.5px] cursor-pointer",
  "hidden-prev":
    "z-10 w-(--nw) left-(--edge) -translate-y-1/2 -rotate-12 rounded-[22px] md:rounded-[26px] border-[2.5px] opacity-0 pointer-events-none",
  "hidden-next":
    "z-10 w-(--nw) left-[calc(100%-var(--nw)-var(--edge))] -translate-y-1/2 rotate-12 rounded-[22px] md:rounded-[26px] border-[2.5px] opacity-0 pointer-events-none",
};

function roleFor(offset: number) {
  if (offset === 0) return "active";
  if (offset === -1) return "prev";
  if (offset === 1) return "next";
  return offset < 0 ? "hidden-prev" : "hidden-next";
}

export default function HeroCarousel({ clips, logos }: { clips: Clip[]; logos: ShowLogos }) {
  const n = clips.length;
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion() ?? false;

  // Playback state for the active clip
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [suspended, setSuspended] = useState(false); // another player took over
  const [started, setStarted] = useState(false); // reduced motion: visitor pressed play
  const [failed, setFailed] = useState(false); // active clip failed to load

  const active = clips[index];
  const shouldPlay = !suspended && inView && pageVisible && (reduced ? started : true);

  const go = useCallback(
    (delta: number) => {
      setIndex((i) => (((i + delta) % n) + n) % n);
      setPlaying(false);
      setFailed(false);
      setSuspended(false);
      setStarted(false);
    },
    [n],
  );

  // Keep the <video> in step with what should be happening.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.volume = START_VOLUME; // the hero has no volume control, so always 70%
    v.muted = muted;
    if (shouldPlay) {
      v.play().catch(() => {
        /* autoplay blocked (e.g. low-power mode): the play button shows */
      });
    } else {
      v.pause();
    }
  }, [shouldPlay, muted, index]);

  // Pause when off screen…
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // …or when the tab is hidden…
  useEffect(() => {
    const onVis = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // …or when another clip or the radio starts.
  useEffect(() => onPlaybackClaim(PLAYER_ID, () => setSuspended(true)), []);

  const onTap = () => {
    const v = videoRef.current;
    if (!v) return;
    if (!playing) {
      // Explicit play: with sound, and take over from anything else.
      setSuspended(false);
      setStarted(true);
      setMuted(false);
      v.muted = false;
      claimPlayback(PLAYER_ID);
      v.play().catch(() => {});
      return;
    }
    if (reduced) {
      setStarted(false);
      return;
    }
    const nextMuted = !muted;
    setMuted(nextMuted);
    v.muted = nextMuted;
    if (!nextMuted) claimPlayback(PLAYER_ID);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  };

  const title = active.title ?? "Clip";
  const tapLabel = !playing
    ? `Play ${title} with sound`
    : reduced
      ? `Pause ${title}`
      : muted
        ? `Turn sound on for ${title}`
        : `Turn sound off for ${title}`;

  const showLogo = logos[active.show];
  const views = active.views ?? 0;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Top clips"
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="grid w-full min-w-0 grid-cols-1 justify-items-center gap-2 rounded-[36px] md:grid-cols-[400px_minmax(0,1fr)] md:items-center md:gap-x-7 md:gap-y-3.5 md:[grid-template-areas:'stage_stats'_'arrows_.']"
    >
      {/* Stage */}
      <motion.div
        ref={stageRef}
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) < 40 || Math.abs(info.offset.x) < Math.abs(info.offset.y)) return;
          go(info.offset.x < 0 ? 1 : -1);
        }}
        className="relative h-[400px] w-full touch-pan-y [--aw:212px] [--edge:-10px] [--nw:150px] md:h-[600px] md:w-[400px] md:[--aw:300px] md:[--edge:0px] md:[--nw:190px] md:[grid-area:stage]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-5 inset-y-10 hidden rounded-[48px] border-[2.5px] border-ink bg-royal md:block"
        />
        {clips.map((clip, i) => {
          const offset = offsetOf(i, index, n);
          const role = roleFor(offset);
          const isActive = role === "active";
          return (
            <div
              key={clip.slug}
              aria-hidden={!isActive}
              onClick={!isActive && Math.abs(offset) === 1 ? () => go(offset) : undefined}
              className={`absolute top-1/2 aspect-[9/16] overflow-hidden border-ink bg-cornflower transition-[left,width,translate,rotate,opacity,border-radius,box-shadow] duration-[450ms] ease-out-expo ${ROLE_CLASSES[role]}`}
            >
              <Image
                src={clip.poster}
                alt=""
                fill
                sizes="(min-width: 768px) 300px, 212px"
                preload={i === 0}
                className="object-cover"
              />
              {isActive && (
                <>
                  <video
                    key={clip.slug}
                    ref={videoRef}
                    src={clip.src}
                    poster={clip.poster}
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onError={() => setFailed(true)}
                    className="absolute inset-0 size-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={onTap}
                    aria-label={tapLabel}
                    aria-pressed={playing && !reduced ? !muted : undefined}
                    disabled={failed}
                    className="group absolute inset-0 flex cursor-pointer items-center justify-center focus-visible:shadow-[inset_0_0_0_3px_var(--color-ink)] focus-visible:outline-offset-[-6px] focus-visible:outline-sun disabled:cursor-default"
                  >
                    {failed ? (
                      <span role="alert" className="mx-4 rounded-2xl border-2 border-ink bg-cream px-3 py-2 text-center text-[13px] font-bold">
                        Sorry, this clip couldn’t be loaded.
                      </span>
                    ) : !playing ? (
                      <span className="flex size-[60px] items-center justify-center rounded-full border-[2.5px] border-ink bg-white transition-transform duration-200 ease-out-expo group-hover:scale-105 md:size-[68px]">
                        <Play size={24} fill="currentColor" strokeWidth={0} aria-hidden="true" className="ml-0.5" />
                      </span>
                    ) : (
                      <span className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full border-2 border-ink bg-white transition-transform duration-200 ease-out-expo group-hover:scale-105">
                        {reduced ? (
                          <Pause size={18} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                        ) : muted ? (
                          <VolumeX size={18} strokeWidth={2.5} aria-hidden="true" />
                        ) : (
                          <Volume2 size={18} strokeWidth={2.5} aria-hidden="true" />
                        )}
                      </span>
                    )}
                  </button>
                </>
              )}
            </div>
          );
        })}
      </motion.div>

      {/* Arrows: centred under the carousel, no dots */}
      <div className="flex justify-center gap-3 md:w-[400px] md:[grid-area:arrows]">
        <button
          type="button"
          aria-label="Previous clip"
          onClick={() => go(-1)}
          className="flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-white transition-colors duration-200 ease-out-expo hover:bg-sun active:translate-y-px md:size-11"
        >
          <ChevronLeft size={18} strokeWidth={2.75} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Next clip"
          onClick={() => go(1)}
          className="flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-white transition-colors duration-200 ease-out-expo hover:bg-sun active:translate-y-px md:size-11"
        >
          <ChevronRight size={18} strokeWidth={2.75} aria-hidden="true" />
        </button>
      </div>

      {/* Stats card */}
      <div className="mt-1.5 grid w-full grid-cols-[minmax(0,1fr)_auto] items-end gap-x-4 gap-y-1.5 rounded-3xl border-[2.5px] border-ink bg-white px-5 py-[18px] shadow-pop-5 md:mt-0 md:flex md:flex-col md:items-stretch md:gap-3.5 md:self-center md:rounded-[28px] md:p-6 md:shadow-pop-6 md:[grid-area:stats]">
        {showLogo.icon ? (
          // The show's white icon on an ink chip (the card itself is white).
          <div className="col-span-full flex size-[38px] items-center justify-center rounded-[10px] border-2 border-ink bg-ink p-1.5 md:size-12 md:rounded-xl md:p-2">
            <LogoSlot name={showLogo.name} logo={showLogo.icon} />
          </div>
        ) : showLogo.logo ? (
          <div className="col-span-full h-[38px] w-[150px] md:h-12 md:w-[180px]">
            <LogoSlot name={showLogo.name} logo={showLogo.logo} className="object-left" />
          </div>
        ) : (
          <div className="col-span-full h-[38px] w-[120px] overflow-hidden rounded-[10px] border-2 border-dashed border-ink bg-cream text-xs font-bold md:h-12 md:w-[150px] md:rounded-xl">
            <LogoSlot name={showLogo.name} logo={null} placeholderLabel="Logo" />
          </div>
        )}
        <div className="font-display text-xl leading-[1.2] font-extrabold md:text-2xl md:leading-[1.15] md:tracking-[-0.02em]">
          {active.title}
        </div>
        <div className="text-right font-display text-[52px] leading-[0.9] font-extrabold tracking-[-0.04em] tabular md:text-left md:text-[88px]">
          <CountUp value={views} />
        </div>
        <div className="col-span-full text-sm text-ink-soft tabular md:-mt-1.5">
          {formatFull(views)} views · {active.platforms.join(" · ")}
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {`Clip ${index + 1} of ${n}: ${title}, ${formatFull(views)} views on ${active.platforms.join(", ")}.`}
      </p>
    </div>
  );
}
