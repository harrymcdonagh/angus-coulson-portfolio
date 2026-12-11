"use client";

/* eslint-disable @next/next/no-img-element -- poster sits under the video during the grow animation */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { type Clip, formatFull } from "../data/clips";
import { claimPlayback } from "../lib/playback";

const PLAYER_ID = "lightbox";

/**
 * The expanded clip player. The frame shares a layoutId with the tile it
 * came from, so it grows out of the tile and shrinks back into it.
 * Plays the original 720×1280 file with sound and controls.
 */
export default function ClipLightbox({
  clip,
  name,
  layoutId,
  onClose,
}: {
  clip: Clip;
  name: string;
  layoutId: string;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [buffering, setBuffering] = useState(true);
  const [failed, setFailed] = useState(false);

  // Lock page scroll, take focus, start playback with sound.
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    claimPlayback(PLAYER_ID);
    videoRef.current?.play().catch(() => setBuffering(false));
    return () => {
      root.style.overflow = prev;
    };
  }, []);

  // Escape closes; Tab stays inside the dialog.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>("button, video[controls]"),
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const views = clip.views !== null ? `${formatFull(clip.views)} views` : null;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={views ? `${name}, ${views}` : name}
      className="fixed inset-0 z-[70] flex items-center justify-center p-5"
    >
      {/* Dimmed backdrop: click to close */}
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 bg-ink/85"
      />

      <div className="pointer-events-none relative flex flex-col items-center gap-4">
        <motion.div
          layoutId={layoutId}
          transition={{ type: "spring", stiffness: 380, damping: 36 }}
          style={{ borderRadius: 28 }}
          className="pointer-events-auto relative aspect-[9/16] w-[min(calc(100vw-40px),calc(min(78svh,860px)*9/16))] overflow-hidden border-[3px] border-ink bg-ink shadow-pop-8"
        >
          <img src={clip.poster} alt="" className="absolute inset-0 size-full object-cover" />
          {failed ? (
            <p
              role="alert"
              className="absolute inset-x-4 top-1/2 m-0 -translate-y-1/2 rounded-2xl border-2 border-ink bg-cream px-3 py-2 text-center text-sm font-bold"
            >
              Sorry, this clip couldn’t be loaded.
            </p>
          ) : (
            <video
              ref={videoRef}
              src={clip.hd}
              poster={clip.poster}
              controls
              playsInline
              preload="auto"
              aria-label={name}
              onWaiting={() => setBuffering(true)}
              onPlaying={() => setBuffering(false)}
              onPause={() => setBuffering(false)}
              onError={() => setFailed(true)}
              className="absolute inset-0 size-full object-cover focus-visible:outline-offset-[-6px] focus-visible:outline-sun"
            />
          )}
          {buffering && !failed && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 size-12 -translate-1/2 animate-spin rounded-full border-4 border-white/30 border-t-white motion-reduce:animate-none"
            />
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.25 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
          className="pointer-events-auto flex max-w-[min(calc(100vw-40px),520px)] flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-white"
        >
          <span className="font-display text-xl leading-tight font-extrabold">{name}</span>
          {views && (
            <span className="text-sm font-semibold text-white/80 tabular">
              {views} · {clip.platforms.join(" · ")}
            </span>
          )}
          {buffering && !failed && <span className="sr-only">Loading</span>}
        </motion.div>
      </div>

      <motion.button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close video"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="press absolute top-[max(16px,env(safe-area-inset-top))] right-4 flex size-12 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-ink bg-white text-ink [--pop:3px] focus-visible:outline-sun"
      >
        <X size={22} strokeWidth={2.75} aria-hidden="true" />
      </motion.button>
    </div>,
    document.body,
  );
}
