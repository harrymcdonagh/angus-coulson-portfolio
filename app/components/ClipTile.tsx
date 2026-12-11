"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Play } from "lucide-react";
import { type Clip, formatFull } from "../data/clips";
import ClipLightbox from "./ClipLightbox";

/**
 * A 9:16 clip tile with its view badge. Clicking it lifts the clip out of
 * the grid into the expanded player (ClipLightbox) over a dimmed page;
 * closing shrinks it back into its slot.
 */
export default function ClipTile({
  clip,
  label,
  tone,
}: {
  clip: Clip;
  /** Accessible name when the clip has no title yet. */
  label: string;
  /** Background behind the poster while it loads. */
  tone: string;
}) {
  const [open, setOpen] = useState(false);
  const wasOpen = useRef(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const layoutId = `clip-frame-${clip.slug}`;
  const name = clip.title ?? label;

  // Return focus to the tile once it has re-mounted after closing.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
    } else if (wasOpen.current) {
      wasOpen.current = false;
      buttonRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  return (
    // "user": shared-layout grow/shrink is skipped under prefers-reduced-motion.
    <MotionConfig reducedMotion="user">
      <div className="flex w-[132px] shrink-0 snap-start flex-col gap-2 md:w-auto md:gap-2.5">
        {/* The slot keeps its space (and shows an outline) while the clip is out. */}
        <div className="relative aspect-[9/16] rounded-[20px] border-2 border-dashed border-ink/40">
          {!open && (
            <motion.button
              ref={buttonRef}
              type="button"
              layoutId={layoutId}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              style={{ borderRadius: 20 }}
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-label={
                clip.views !== null
                  ? `Play ${name}, ${formatFull(clip.views)} views`
                  : `Play ${name}`
              }
              className={`group zoom-frame absolute -inset-0.5 cursor-pointer overflow-hidden border-2 border-ink md:border-[2.5px] ${tone} after:pointer-events-none after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none focus-visible:after:shadow-[inset_0_0_0_3px_var(--color-ink),inset_0_0_0_6px_var(--color-sun),inset_0_0_0_8px_var(--color-ink)]`}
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
              {clip.display && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 left-2 rounded-full border-2 border-ink bg-white px-[9px] py-[3px] text-[13px] font-extrabold tabular md:px-2.5 md:py-1"
                >
                  {clip.display}
                </span>
              )}
            </motion.button>
          )}
        </div>
        {clip.title && <div className="text-[13px] leading-[1.3] font-bold">{clip.title}</div>}
      </div>

      <AnimatePresence>
        {open && (
          <ClipLightbox
            key={clip.slug}
            clip={clip}
            name={name}
            layoutId={layoutId}
            onClose={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
