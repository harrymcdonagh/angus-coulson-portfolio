"use client";

/**
 * One-player-at-a-time coordination across the page.
 * A player calls claimPlayback(id) when it starts playing with intent
 * (sound on, or user pressed play). Every other subscriber pauses.
 */

const EVENT = "ac:playback-claim";

export function claimPlayback(id: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: id }));
}

export function onPlaybackClaim(id: string, pause: () => void): () => void {
  const handler = (e: Event) => {
    if ((e as CustomEvent<string>).detail !== id) pause();
  };
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}
