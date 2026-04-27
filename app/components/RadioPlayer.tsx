'use client';

import { useRef, useState, useEffect, useLayoutEffect, useCallback } from 'react';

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
  const drawBarsRef = useRef<(() => void) | undefined>(undefined);

  const stopVisualiser = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    setBarHeights(Array(BAR_COUNT).fill(MIN_BAR_HEIGHT));
  }, []);

  const resetPlaybackState = useCallback(() => {
    setBarHeights(Array(BAR_COUNT).fill(MIN_BAR_HEIGHT));
    setLoadError(false);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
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
    rafRef.current = requestAnimationFrame(() => drawBarsRef.current?.());
  }, []);

  useLayoutEffect(() => {
    drawBarsRef.current = drawBars;
  }, [drawBars]);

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
    return () => {
      audioCtxRef.current?.close();
    };
  }, []);

  useEffect(() => {
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    cancelAnimationFrame(rafRef.current);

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
          cancelAnimationFrame(rafRef.current);
          rafRef.current = requestAnimationFrame(drawBars);
        }).catch((err: unknown) => {
          if (err instanceof DOMException && err.name !== 'AbortError') setLoadError(true);
        });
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
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(drawBars);
      }).catch((err: unknown) => {
        if (err instanceof DOMException && err.name !== 'AbortError') setLoadError(true);
      });
    }
  }, [isPlaying, stopVisualiser, initAudioGraph, drawBars]);

  const handleSeek = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    audio.currentTime = ((e.clientX - rect.left) / rect.width) * duration;
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  }, [duration]);

  const handleTrackSwitch = useCallback((index: number) => {
    if (index === activeTrack) return;
    audioRef.current?.pause();
    cancelAnimationFrame(rafRef.current);
    resetPlaybackState();
    autoPlayRef.current = true;
    setActiveTrack(index);
  }, [activeTrack, resetPlaybackState]);

  const handleSkipBack = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.currentTime > 2) {
      audio.currentTime = 0;
    } else {
      const wasPlaying = !audio.paused;
      audio.pause();
      cancelAnimationFrame(rafRef.current);
      resetPlaybackState();
      autoPlayRef.current = wasPlaying;
      setActiveTrack(i => (i - 1 + TRACKS.length) % TRACKS.length);
    }
  }, [resetPlaybackState]);

  const handleSkipNext = useCallback(() => {
    const wasPlaying = !(audioRef.current?.paused ?? true);
    audioRef.current?.pause();
    cancelAnimationFrame(rafRef.current);
    resetPlaybackState();
    autoPlayRef.current = wasPlaying;
    setActiveTrack(i => (i + 1) % TRACKS.length);
  }, [resetPlaybackState]);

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
