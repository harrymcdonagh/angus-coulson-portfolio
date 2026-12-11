/* ------------------------------------------------------------------ */
/*  Clip data — the single source for every view count on the site.   */
/* ------------------------------------------------------------------ */

export type ShowId = "untapped" | "high-performance" | "hp-business";
export type Platform = "Instagram" | "Facebook" | "TikTok";

export interface Clip {
  slug: string;
  /** Visible title under the tile. null = not supplied yet. */
  title: string | null;
  show: ShowId;
  /** Total views across platforms. null = no figure yet (Untapped). */
  views: number | null;
  /** Short display string, e.g. "4.1M". */
  display: string | null;
  platforms: Platform[];
  /** 540×960 web encode: tiles and the hero carousel. */
  src: string;
  /** Original 720×1280 file: the expanded player only. */
  hd: string;
  poster: string;
}

const ALL: Platform[] = ["Instagram", "Facebook", "TikTok"];
const IG: Platform[] = ["Instagram"];

function clip(
  slug: string,
  title: string | null,
  show: ShowId,
  views: number | null,
  display: string | null,
  platforms: Platform[],
): Clip {
  return {
    slug,
    title,
    show,
    views,
    display,
    platforms,
    src: `/clips/${slug}.mp4`,
    hd: `/clips/hd/${slug}.mp4`,
    poster: `/clips/posters/${slug}.jpg`,
  };
}

export const clips: Clip[] = [
  // High Performance
  clip("dan-burn", "Dan Burn", "high-performance", 4_100_000, "4.1M", ALL),
  clip("michael-owen-blind-ranking", "Michael Owen’s blind ranking", "high-performance", 3_800_000, "3.8M", ALL),
  clip("owen-hargreaves-cr7", "Owen Hargreaves on CR7", "high-performance", 3_700_000, "3.7M", ALL),
  clip("geir-jordet-england-penalties", "Geir Jordet on England penalties", "high-performance", 3_000_000, "3M", ALL),
  clip("yaya-toure", "Yaya Touré", "high-performance", 2_700_000, "2.7M", ALL),
  clip("gareth-southgate-england-fans", "Gareth Southgate on England fans", "high-performance", 2_000_000, "2M", ALL),
  clip("luke-onien-premier-league-debut", "Luke O’Nien on his Premier League debut", "high-performance", 1_300_000, "1.3M", ALL),

  // HP Business
  clip("paul-gilroy-man-city", "Paul Gilroy on Man City", "hp-business", 237_000, "237K", IG),
  clip("brentford", "Brentford", "hp-business", 129_000, "129K", IG),
  clip("paul-gilroy-city-could-lose", "Paul Gilroy: how much City could lose", "hp-business", 125_000, "125K", IG),
  clip("kieran-maguire-man-city", "Kieran Maguire on Man City", "hp-business", 118_000, "118K", IG),

  // Untapped — titles and view counts still to be supplied
  clip("untapped-2", null, "untapped", null, null, ALL),
  clip("untapped-3", null, "untapped", null, null, ALL),
  clip("untapped-4", null, "untapped", null, null, ALL),
  clip("untapped-5", null, "untapped", null, null, ALL),
  clip("untapped-6", null, "untapped", null, null, ALL),
];

export function clipsForShow(show: ShowId): Clip[] {
  return clips.filter((c) => c.show === show);
}

export function totalViews(list: Clip[]): number {
  return list.reduce((sum, c) => sum + (c.views ?? 0), 0);
}

/** Clips with a view figure, highest first. */
export const rankedClips: Clip[] = clips
  .filter((c) => c.views !== null)
  .sort((a, b) => (b.views ?? 0) - (a.views ?? 0));

/** The hero carousel: top five by views. */
export const heroClips: Clip[] = rankedClips.slice(0, 5);

/** 21,209,000 across the 11 clips with figures. */
export const allClipViews = totalViews(rankedClips);

/* ------------------------------------------------------------------ */
/*  Formatting                                                         */
/* ------------------------------------------------------------------ */

/** 4_100_000 → "4.1M", 3_000_000 → "3M", 609_000 → "609K". */
export function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${trim((n / 1_000_000).toFixed(1))}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(Math.round(n));
}

function trim(s: string) {
  return s.endsWith(".0") ? s.slice(0, -2) : s;
}

/** 4_100_000 → "4,100,000" */
export function formatFull(n: number): string {
  return n.toLocaleString("en-GB");
}

export function clipLabel(c: Clip, index: number): string {
  return c.title ?? `${showNames[c.show]} clip ${index + 1}`;
}

export const showNames: Record<ShowId, string> = {
  untapped: "Untapped",
  "high-performance": "High Performance",
  "hp-business": "HP Business",
};
