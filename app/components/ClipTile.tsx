"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { type Clip, formatFull } from "../data/clips";
import { claimPlayback, onPlaybackClaim } from "../lib/playback";

/**
 * A 9:16 clip tile with its view badge. Clicking plays it inline, in place,
 * with controls. Starting it pauses whatever else is playing on the page.
 */
export default function ClipTile({
  clip,
  label,
  tone,
  dashed = false,
}: {
  clip: Clip;
  /** Accessible name when the clip has no title yet. */
  label: string;
  /** Background behind the poster while it loads. */
  tone: string;
  dashed?: boolean;
}) {
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const id = `tile:${clip.slug}`;

  useEffect(() => onPlaybackClaim(id, () => videoRef.current?.pause()), [id]);

  // Start playback as soon as the video element mounts after the click,
  // and move focus to it so keyboard users don't drop to <body>.
  useEffect(() => {
    if (!active) return;
    const v = videoRef.current;
    v?.focus({ preventScroll: true });
    v?.play().catch(() => {});
  }, [active]);

  const name = clip.title ?? label;
  const badge = clip.display;

  return (
    <div className="flex w-[132px] shrink-0 snap-start flex-col gap-2 md:w-auto md:gap-2.5">
      <div
        className={`relative aspect-[9/16] overflow-hidden rounded-[18px] border-2 border-ink md:rounded-[20px] md:border-[2.5px] ${tone} ${
          dashed ? "border-dashed" : ""
        }`}
      >
        {failed ? (
          <p
            role="alert"
            className="absolute inset-0 m-0 flex items-center justify-center bg-cream p-3 text-center text-[13px] font-bold"
          >
            Sorry, this clip couldn’t be loaded.
          </p>
        ) : active ? (
          <video
            ref={videoRef}
            src={clip.src}
            poster={clip.poster}
            controls
            playsInline
            preload="auto"
            onPlay={() => claimPlayback(id)}
            onError={() => setFailed(true)}
            className="absolute inset-0 size-full bg-ink object-cover focus-visible:outline-offset-[-6px] focus-visible:outline-sun"
            aria-label={name}
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              claimPlayback(id);
              setActive(true);
            }}
            aria-label={
              clip.views !== null
                ? `Play ${name}, ${formatFull(clip.views)} views`
                : `Play ${name}`
            }
            className="group zoom-frame absolute inset-0 cursor-pointer after:pointer-events-none after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none focus-visible:after:shadow-[inset_0_0_0_3px_var(--color-ink),inset_0_0_0_6px_var(--color-sun),inset_0_0_0_8px_var(--color-ink)]"
          >
            <Image
              src={clip.poster}
              alt=""
              fill
              sizes="(min-width: 768px) 160px, 132px"
              className="object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 flex size-11 -translate-1/2 items-center justify-center rounded-full border-2 border-ink bg-white transition-transform duration-200 ease-out-expo group-hover:scale-110"
            >
              <Play size={18} fill="currentColor" strokeWidth={0} className="ml-0.5" />
            </span>
            {badge && (
              <span
                aria-hidden="true"
                className="absolute bottom-2 left-2 rounded-full border-2 border-ink bg-white px-[9px] py-[3px] text-[13px] font-extrabold tabular md:px-2.5 md:py-1"
              >
                {badge}
              </span>
            )}
          </button>
        )}
      </div>
      {clip.title && <div className="text-[13px] leading-[1.3] font-bold">{clip.title}</div>}
    </div>
  );
}
