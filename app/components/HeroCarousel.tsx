"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { type Clip, type ShowId, formatFull } from "../data/clips";
import { claimPlayback, onPlaybackClaim } from "../lib/playback";
import CountUp from "./CountUp";
import LogoSlot from "./LogoSlot";
import PlatformIcon from "./PlatformIcon";
import type { LogoAsset } from "../data/brands";

type ShowLogos = Record<ShowId, { name: string; logo: LogoAsset | null; icon: LogoAsset | null }>;

const PLAYER_ID = "hero";

/** Hero clips play at 60% volume when the sound is turned on. */
const START_VOLUME = 0.6;

/** Where a card sits relative to the active one: -2…2 (±2 are hidden). */
function offsetOf(i: number, index: number, n: number) {
  let d = (((i - index) % n) + n) % n;
  if (d > n / 2) d -= n;
  return d;
}

/*
 * Every card is the active card's size (--aw) and sits at the stage centre;
 * roles only change its transform. Moving, tilting and shrinking with one
 * transform keeps the animation on the compositor, which iOS Safari runs
 * smoothly (animating width/left alongside it stuttered and jumped there).
 *
 *   --aw    card width         --edge  how far a neighbour's outer edge sits
 *   --tilt  neighbour rotation         past the stage edge
 *   50cqw   half the stage width (the stage is a size container)
 *
 * Neighbours scale to 0.635 of the active card (phone 150/236, desktop 190/300),
 * so their outer edge is half of that, 31.75% of the card, from their centre.
 */
type Role = "prev" | "active" | "next" | "hidden-prev" | "hidden-next";

const NEIGHBOUR_SCALE = 0.635;
const toLeft = "calc(-50% - 50cqw + var(--edge) + 31.75%)";
const toRight = "calc(-50% + 50cqw - var(--edge) - 31.75%)";

const ROLE_TRANSFORMS: Record<Role, string> = {
  active: "translate(-50%, -50%) rotate(0deg) scale(1)",
  prev: `translate(${toLeft}, -50%) rotate(calc(var(--tilt) * -1)) scale(${NEIGHBOUR_SCALE})`,
  next: `translate(${toRight}, -50%) rotate(var(--tilt)) scale(${NEIGHBOUR_SCALE})`,
  "hidden-prev": `translate(${toLeft}, -50%) rotate(-12deg) scale(${NEIGHBOUR_SCALE})`,
  "hidden-next": `translate(${toRight}, -50%) rotate(12deg) scale(${NEIGHBOUR_SCALE})`,
};

/* Neighbours are drawn at full size then scaled, so their border and radius
   are set larger to land at 2.5px and 22px (26px desktop) on screen. */
const ROLE_CLASSES: Record<Role, string> = {
  active: "z-30 rounded-[28px] md:rounded-[34px] border-[3px] shadow-pop-6 md:shadow-pop-8",
  prev: "z-20 rounded-[35px] md:rounded-[41px] border-4 cursor-pointer",
  next: "z-20 rounded-[35px] md:rounded-[41px] border-4 cursor-pointer",
  "hidden-prev": "z-10 rounded-[35px] md:rounded-[41px] border-4 opacity-0 pointer-events-none",
  "hidden-next": "z-10 rounded-[35px] md:rounded-[41px] border-4 opacity-0 pointer-events-none",
};

function roleFor(offset: number): Role {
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
    v.volume = START_VOLUME; // the hero has no volume control, so always 60%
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
        className="@container relative -mx-5 h-[calc(var(--aw)*16/9+32px)] w-[calc(100%+40px)] touch-pan-y overflow-x-clip [--aw:min(236px,62vw)] [--edge:-44px] [--tilt:7deg] md:mx-0 md:h-[600px] md:w-[400px] md:overflow-x-visible md:[--aw:300px] md:[--edge:0px] md:[--tilt:8deg] md:[grid-area:stage]"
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
              style={{ transform: ROLE_TRANSFORMS[role] }}
              className={`absolute top-1/2 left-1/2 aspect-[9/16] w-(--aw) overflow-hidden border-ink bg-cornflower transition-[transform,opacity,border-radius,border-width,box-shadow] duration-[450ms] ease-out-expo will-change-transform ${ROLE_CLASSES[role]}`}
            >
              <Image
                src={clip.poster}
                alt=""
                fill
                sizes="(min-width: 768px) 300px, 236px"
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
                    muted
                    playsInline
                    preload="metadata"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    // When a clip finishes, move on to the next one (the loop wraps round).
                    onEnded={() => go(1)}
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
      <div className="mt-1.5 flex w-full flex-col overflow-hidden rounded-3xl border-[2.5px] border-ink bg-white shadow-pop-5 md:mt-0 md:self-center md:rounded-[28px] md:shadow-pop-6 md:[grid-area:stats]">
        {/* Show + clip */}
        <div className="flex items-center gap-3 px-5 pt-[18px] md:flex-col md:items-start md:gap-3.5 md:px-6 md:pt-6">
          {showLogo.icon ? (
            // The show's white icon on an ink chip (the card itself is white).
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-ink p-1.5 md:size-12 md:p-2">
              <LogoSlot name={showLogo.name} logo={showLogo.icon} />
            </div>
          ) : showLogo.logo ? (
            <div className="h-10 w-[120px] shrink-0 md:h-12">
              <LogoSlot name={showLogo.name} logo={showLogo.logo} className="object-left" />
            </div>
          ) : (
            <div className="size-10 shrink-0 overflow-hidden rounded-xl border-2 border-dashed border-ink bg-cream text-[10px] font-bold md:size-12">
              <LogoSlot name={showLogo.name} logo={null} placeholderLabel="Logo" />
            </div>
          )}
          <div className="flex min-h-[2.3em] min-w-0 items-center font-display text-xl leading-[1.15] font-extrabold tracking-[-0.02em] md:min-h-[3.45em] md:items-start md:text-2xl">
            {/* Non-breaking hyphens keep words like "call-up" whole. */}
            {active.title?.replace(/-/g, "\u2011")}
          </div>
        </div>

        {/* Views across platforms, centred */}
        <div className="mt-4 flex flex-col items-center gap-3 border-t-[2.5px] border-ink bg-sky px-5 pt-5 pb-5 text-center md:mt-5 md:gap-3.5 md:px-6 md:pt-6 md:pb-6">
          <div className="font-display text-[64px] leading-[0.85] font-extrabold tracking-[-0.04em] tabular md:text-[88px]">
            <CountUp value={views} />
          </div>
          <div className="flex items-center gap-2.5 md:flex-col md:gap-2">
            <span className="text-[15px] font-semibold whitespace-nowrap">views across</span>
            <ul aria-label="Platforms" className="m-0 flex list-none items-center gap-1.5 p-0">
              {active.platforms.map((p) => (
                <li
                  key={p}
                  title={p}
                  className="flex size-9 items-center justify-center rounded-full border-2 border-ink bg-white"
                >
                  <PlatformIcon platform={p} size={18} strokeWidth={2.25} />
                  <span className="sr-only">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {`Clip ${index + 1} of ${n}: ${title}, ${formatFull(views)} views on ${active.platforms.join(", ")}.`}
      </p>
    </div>
  );
}
