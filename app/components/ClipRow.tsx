"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Phone: a horizontal snap row of clip tiles with a visible scroll bar under it
 * (mobile browsers hide their own). The thumb tracks the row and can be dragged;
 * tapping the track jumps there. Desktop: the row is a grid and the bar is hidden.
 */
export default function ClipRow({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // Thumb size and position as fractions of the track.
  // Starts empty so the server render reserves the bar without guessing its size.
  const [thumb, setThumb] = useState({ size: 0, start: 0 });
  const drag = useRef<{ pointerId: number; offset: number } | null>(null);

  const measure = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    const { scrollLeft, scrollWidth, clientWidth } = row;
    const size = scrollWidth > 0 ? Math.min(1, clientWidth / scrollWidth) : 1;
    const max = scrollWidth - clientWidth;
    const progress = max > 0 ? Math.min(1, Math.max(0, scrollLeft / max)) : 0;
    setThumb({ size, start: progress * (1 - size) });
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    // ResizeObserver also fires once on observe, which takes the first measurement.
    row.addEventListener("scroll", measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(row);
    return () => {
      row.removeEventListener("scroll", measure);
      ro.disconnect();
    };
  }, [measure]);

  /** Scroll the row so the thumb's left edge sits at `fraction` of the track. */
  const scrollToFraction = (fraction: number, smooth: boolean) => {
    const row = rowRef.current;
    if (!row || thumb.size <= 0 || thumb.size >= 1) return;
    const progress = Math.min(1, Math.max(0, fraction / (1 - thumb.size)));
    row.scrollTo({
      left: progress * (row.scrollWidth - row.clientWidth),
      behavior: smooth ? "smooth" : "instant",
    });
  };

  const fractionAt = (clientX: number) => {
    const rect = trackRef.current!.getBoundingClientRect();
    return (clientX - rect.left) / rect.width;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const at = fractionAt(e.clientX);
    const onThumb = at >= thumb.start && at <= thumb.start + thumb.size;
    if (!onThumb) {
      // Tap on the track: centre the thumb there.
      scrollToFraction(at - thumb.size / 2, true);
      return;
    }
    // Snap points fight a drag, so switch them off until it ends.
    rowRef.current?.style.setProperty("scroll-snap-type", "none");
    drag.current = { pointerId: e.pointerId, offset: at - thumb.start };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (drag.current?.pointerId !== e.pointerId) return;
    scrollToFraction(fractionAt(e.clientX) - drag.current.offset, false);
  };

  const endDrag = (e: React.PointerEvent) => {
    if (drag.current?.pointerId !== e.pointerId) return;
    drag.current = null;
    rowRef.current?.style.removeProperty("scroll-snap-type");
  };

  return (
    <div className="flex flex-col gap-3.5 md:contents">
      <div ref={rowRef} className={className}>
        {children}
      </div>

      <div className="px-5 md:hidden" aria-hidden="true">
        <div
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          // A taller invisible hit area around the slim visible track.
          className="relative -my-2 h-7 cursor-pointer touch-none py-2"
        >
          <div className="relative h-full rounded-full border-2 border-ink bg-white/70">
            <div
              className="absolute inset-y-0 rounded-full bg-ink"
              style={{
                left: `${thumb.start * 100}%`,
                width: `${thumb.size * 100}%`,
                visibility:
                  thumb.size > 0 && thumb.size < 1 ? "visible" : "hidden",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
