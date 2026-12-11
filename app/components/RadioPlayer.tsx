"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { radioTracks } from "../data/content";
import { claimPlayback, onPlaybackClaim } from "../lib/playback";

const PLAYER_ID = "radio";

/** Static waveform silhouette from the design (56 bars, heights in px of 56). */
const WAVE = [
  8, 33, 43, 35, 16, 14, 15, 10, 15, 8, 26, 40, 40, 21, 23, 42, 42, 26, 9, 17, 12, 12, 12, 16, 34,
  42, 31, 10, 35, 45, 35, 16, 16, 17, 9, 13, 9, 25, 39, 38, 19, 25, 43, 43, 26, 10, 19, 15, 9, 11,
  16, 32, 40, 29, 12, 37,
];

function formatTime(s: number) {
  if (!Number.isFinite(s) || s < 0) return "–:––";
  return `${Math.floor(s / 60)}:${Math.floor(s % 60)
    .toString()
    .padStart(2, "0")}`;
}

/** Track lengths round to the nearest second (158.96s → 2:39). */
const formatLength = (s: number) => formatTime(Math.round(s));

export default function RadioPlayer() {
  const audioRefs = useRef<(HTMLAudioElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [durations, setDurations] = useState<number[]>(() => radioTracks.map(() => NaN));
  const [volume, setVolume] = useState(0.8);
  const [error, setError] = useState(false);
  const [buffering, setBuffering] = useState(false);

  const audio = useCallback((i: number) => audioRefs.current[i] ?? null, []);
  const duration = durations[active];

  // Volume applies to every track.
  useEffect(() => {
    audioRefs.current.forEach((a) => {
      if (a) a.volume = volume;
    });
  }, [volume]);

  // Pause when another clip starts.
  useEffect(() => onPlaybackClaim(PLAYER_ID, () => audio(active)?.pause()), [active, audio]);

  const recordDuration = useCallback((i: number, d: number) => {
    if (!Number.isFinite(d)) return;
    setDurations((ds) => (ds[i] === d ? ds : ds.map((v, j) => (j === i ? d : v))));
  }, []);

  const playTrack = useCallback(
    (i: number) => {
      const a = audio(i);
      if (!a) return;
      setError(false);
      // HAVE_FUTURE_DATA = 3: anything less means a visible wait.
      if (a.readyState < 3) setBuffering(true);
      claimPlayback(PLAYER_ID);
      a.play().catch((err: unknown) => {
        if (!(err instanceof DOMException && err.name === "AbortError")) setError(true);
      });
    },
    [audio],
  );

  const switchTo = useCallback(
    (i: number, autoplay: boolean) => {
      const current = audio(active);
      if (current) {
        current.pause();
        current.currentTime = 0;
      }
      setActive(i);
      setCurrentTime(0);
      if (autoplay) playTrack(i);
    },
    [active, audio, playTrack],
  );

  const togglePlay = () => {
    const a = audio(active);
    if (!a) return;
    if (a.paused) playTrack(active);
    else a.pause();
  };

  const prev = () => {
    const a = audio(active);
    if (a && a.currentTime > 2) {
      a.currentTime = 0;
      return;
    }
    switchTo((active - 1 + radioTracks.length) % radioTracks.length, playing);
  };

  const next = () => switchTo((active + 1) % radioTracks.length, playing);

  const seekTo = (t: number) => {
    const a = audio(active);
    if (!a || !Number.isFinite(duration)) return;
    a.currentTime = Math.max(0, Math.min(duration, t));
    setCurrentTime(a.currentTime);
  };

  const onWaveClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    seekTo(((e.clientX - rect.left) / rect.width) * duration);
  };

  const onWaveKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key];
    if (step !== undefined) {
      e.preventDefault();
      seekTo(currentTime + step);
    } else if (e.key === "Home") {
      e.preventDefault();
      seekTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      seekTo(duration);
    }
  };

  const progress = Number.isFinite(duration) && duration > 0 ? currentTime / duration : 0;
  const track = radioTracks[active];

  return (
    <section
      id="audio"
      aria-labelledby="audio-title"
      className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 pt-8 pb-6 md:gap-8 md:px-10 md:pt-6 md:pb-[72px]"
    >
      <h2
        id="audio-title"
        className="m-0 text-4xl leading-[1.05] font-extrabold tracking-[-0.035em] md:text-6xl md:tracking-[-0.04em]"
      >
        Radio packages
      </h2>

      {radioTracks.map((t, i) => (
        <audio
          key={t.src}
          ref={(el) => {
            audioRefs.current[i] = el;
            // Metadata may have loaded before hydration attached the listener.
            if (el && el.readyState >= 1) recordDuration(i, el.duration);
          }}
          src={t.src}
          preload="metadata"
          onLoadedMetadata={(e) => recordDuration(i, e.currentTarget.duration)}
          onPlay={() => i === active && setPlaying(true)}
          onPause={() => {
            if (i !== active) return;
            setPlaying(false);
            setBuffering(false);
          }}
          onWaiting={() => i === active && setBuffering(true)}
          onPlaying={() => i === active && setBuffering(false)}
          onEnded={() => {
            if (i !== active) return;
            setPlaying(false);
            setCurrentTime(0);
          }}
          onTimeUpdate={(e) => i === active && setCurrentTime(e.currentTarget.currentTime)}
          onError={() => {
            if (i !== active) return;
            setError(true);
            setBuffering(false);
          }}
        />
      ))}

      <div className="flex flex-col overflow-hidden rounded-[26px] border-[2.5px] border-ink bg-royal text-white shadow-pop-5 md:flex-row md:flex-wrap md:rounded-[36px] md:shadow-pop-8">
        {/* Player */}
        <div className="on-royal flex min-w-0 flex-col gap-4 p-5 md:flex-[999_1_520px] md:gap-[22px] md:p-8">
          <div className="flex items-center gap-3.5 md:gap-5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
              aria-busy={buffering || undefined}
              className="press relative flex size-[60px] shrink-0 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-ink bg-sun text-ink [--pop:3px] md:size-[76px] md:[--pop:4px]"
            >
              {buffering && (
                <span
                  aria-hidden="true"
                  className="absolute -inset-[7px] animate-spin rounded-full border-[3px] border-transparent border-t-white motion-reduce:animate-none"
                />
              )}
              {playing ? (
                <Pause size={26} fill="currentColor" strokeWidth={0} aria-hidden="true" />
              ) : (
                <Play size={26} fill="currentColor" strokeWidth={0} aria-hidden="true" className="ml-1" />
              )}
            </button>
            <div className="min-w-0" aria-live="polite">
              <div className="text-xs font-semibold md:text-[13px]">
                Now playing · {active + 1} of {radioTracks.length}
                {buffering && " · Loading…"}
              </div>
              <h3 className="m-0 text-[19px] leading-[1.2] font-extrabold md:text-[26px] md:leading-[1.15]">
                {track.title}
              </h3>
            </div>
          </div>

          {/* Waveform doubles as the seek bar */}
          <div
            role="slider"
            tabIndex={0}
            aria-label={`Seek ${track.title}`}
            aria-valuemin={0}
            aria-valuemax={Number.isFinite(duration) ? Math.round(duration) : 0}
            aria-valuenow={Math.round(currentTime)}
            aria-valuetext={`${formatTime(currentTime)} of ${formatLength(duration)}`}
            onClick={onWaveClick}
            onKeyDown={onWaveKey}
            className="flex h-11 cursor-pointer items-center gap-0.5 overflow-hidden rounded-md min-[400px]:gap-[3px] md:h-14 md:gap-1"
          >
            {WAVE.map((h, i) => (
              <div
                key={i}
                aria-hidden="true"
                className={`min-w-px flex-1 rounded-sm transition-colors duration-150 md:rounded ${
                  (i + 0.5) / WAVE.length <= progress ? "bg-white" : "bg-white/35"
                }`}
                style={{ height: `${(h / 56) * 100}%` }}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 md:gap-4">
            <div className="text-[13px] font-semibold tabular">
              {formatTime(currentTime)} / {formatLength(duration)}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous track"
                className="flex size-11 cursor-pointer items-center justify-center rounded-[14px] border-2 border-ink bg-white text-ink transition-colors duration-200 ease-out-expo hover:bg-sun active:translate-y-px"
              >
                <SkipBack size={18} strokeWidth={2.25} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next track"
                className="flex size-11 cursor-pointer items-center justify-center rounded-[14px] border-2 border-ink bg-white text-ink transition-colors duration-200 ease-out-expo hover:bg-sun active:translate-y-px"
              >
                <SkipForward size={18} strokeWidth={2.25} aria-hidden="true" />
              </button>
              <label className="ml-2 hidden items-center gap-2 text-[13px] font-semibold md:flex">
                Volume
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(volume * 100)}
                  onChange={(e) => setVolume(Number(e.target.value) / 100)}
                  className="w-[110px] cursor-pointer accent-sun"
                />
              </label>
            </div>
          </div>

          {error && (
            <p role="alert" className="m-0 text-[13px] font-semibold">
              Sorry, this track couldn’t be loaded.
            </p>
          )}
        </div>

        {/* Tracklist */}
        <div className="flex flex-col gap-2 border-t-[2.5px] border-ink bg-cream p-3.5 md:flex-[1_1_300px] md:gap-2.5 md:border-t-0 md:border-l-[2.5px] md:p-5">
          <h3 className="sr-only">Tracklist</h3>
          {radioTracks.map((t, i) => {
            const isActive = i === active;
            return (
              <button
                key={t.src}
                type="button"
                onClick={() => (isActive ? togglePlay() : switchTo(i, true))}
                aria-current={isActive ? "true" : undefined}
                className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 border-ink px-3.5 py-3 text-left transition-colors duration-200 ease-out-expo md:min-h-16 md:gap-3.5 md:rounded-[18px] md:px-[18px] md:py-3.5 ${
                  isActive ? "bg-ink text-white" : "bg-white text-ink hover:bg-sky"
                }`}
              >
                <span className="text-xs font-extrabold tabular">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-sm leading-[1.3] font-bold md:text-[15px] md:leading-[1.35]">
                  {t.title}
                </span>
                <span className="text-xs font-bold tabular">
                  <span className="sr-only">Length </span>
                  {formatLength(durations[i])}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
