'use client';

const BAR_COUNT = 24;
const MIN_BAR_HEIGHT = 2;

const TRACKS = [
  { title: 'Cost of Living', src: '/cost%20of%20living%20package%20radio.mp3' },
  { title: 'Mental Health', src: '/mental%20health%20radio%20package.wav' },
  { title: 'Social Media', src: '/social%20media%20radio%20package.wav' },
];

export default function RadioPlayer() {
  const activeTrack = 0;
  const isPlaying = false;
  const currentTime = 0;
  const duration = 0;
  const barHeights = Array(BAR_COUNT).fill(MIN_BAR_HEIGHT);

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
          <div className="h-[2px] bg-border mb-1.5 cursor-pointer">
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
              aria-label="Previous track"
              className="w-8 h-8 rounded-full border border-border-light flex items-center justify-center text-muted hover:text-cream hover:border-muted transition-colors duration-200"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M1 1h1.5v4.3L10 1v10L2.5 6.7V11H1z" />
              </svg>
            </button>
            <button
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="w-[42px] h-[42px] rounded-full bg-accent hover:bg-accent-hover flex items-center justify-center text-white transition-colors duration-200"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" style={{ marginLeft: '2px' }}>
                <path d="M2 1l10 6-10 6z" />
              </svg>
            </button>
            <button
              aria-label="Next track"
              className="w-8 h-8 rounded-full border border-border-light flex items-center justify-center text-muted hover:text-cream hover:border-muted transition-colors duration-200"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M11 1h-1.5v4.3L2 1v10l7.5-4.3V11H11z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Track switcher */}
        <div className="flex border border-border border-t-0">
          {TRACKS.map((track, i) => (
            <button
              key={i}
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
