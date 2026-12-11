"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { formatCompact } from "../data/clips";

/**
 * A compact view count ("4.1M") that counts from its previous value to the
 * new one whenever `value` changes. No count on first render, and none at
 * all with prefers-reduced-motion.
 */
export default function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const from = prev.current;
    prev.current = value;
    if (from === value || reduced) {
      node.textContent = formatCompact(value);
      return;
    }
    const controls = animate(from, value, {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = formatCompact(v);
      },
      onComplete: () => {
        node.textContent = formatCompact(value);
      },
    });
    return () => controls.stop();
  }, [value, reduced]);

  // Text is written imperatively after mount so React never flashes the
  // final value before the count starts.
  const [initial] = useState(() => formatCompact(value));
  return (
    <span ref={ref} className={className}>
      {initial}
    </span>
  );
}
