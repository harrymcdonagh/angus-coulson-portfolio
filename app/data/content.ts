/* ------------------------------------------------------------------ */
/*  Writing, experience and contact content (copy from the design).   */
/* ------------------------------------------------------------------ */

import type { BrandId } from "./brands";

export const EMAIL = "anguscoulson1@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/angus-coulson-34701435b/";

export interface FeaturedArticle {
  outlet: string;
  brand: BrandId;
  date: string;
  title: string;
  url: string | null;
  /** Article image; null renders the placeholder tile. */
  image: string | null;
  /** CSS object-position for the crop, e.g. "50% 25%" to keep a face in frame. */
  imagePosition?: string;
}

/** The lead card in Writing. */
export const featuredArticle: FeaturedArticle & { standfirst: string } = {
  outlet: "The Spurs Web",
  brand: "the-spurs-web",
  date: "Mar 2026",
  title: "Pochettino to Tudor: Ranking Tottenham’s modern managers by legacy and impact",
  standfirst:
    "From Igor Tudor to Mauricio Pochettino, let’s take a look at where each modern Tottenham manager ranks based on the legacy they leave.",
  url: "https://www.spurs-web.com/spurs-news/pochettino-to-tudor-ranking-tottenhams-modern-managers-by-legacy-and-impact/",
  image: "/images/articles/poch_mourinho.webp",
  imagePosition: "50% 35%",
};

/** The Times feature, published in print (no online link). Headline, standfirst and image still to come. */
export const timesFeature = {
  outlet: "The Times",
  brand: "the-times" as BrandId,
  date: "April 2026",
  title: "[Bylined feature headline]",
  standfirst: "[One-line standfirst for the Times feature]",
  url: null as string | null,
  image: null as string | null,
};

export const dailyMailFeatures: (FeaturedArticle & { tone: "royal" | "aqua" })[] = [
  {
    outlet: "Daily Mail Sport",
    brand: "daily-mail-sport",
    date: "Jan 2026",
    title:
      "The World Cup-winning captain in Uzbekistan, the Premier League cult hero managing Pakistan…",
    url: "https://www.dailymail.co.uk/sport/football/article-15302859/The-World-Cup-winning-captain-Uzbekistan-Premier-League-cult-hero-managing-Pakistan-Man-United-treble-winner-charge-Trinidad-Tobago-legends-managing-unexpected-roles.html",
    image: "/images/articles/world-cup.png",
    imagePosition: "56% 22%",
    tone: "royal",
  },
  {
    outlet: "Daily Mail Sport",
    brand: "daily-mail-sport",
    date: "Jan 2026",
    title: "Morgan Rogers earns a spot in attack… and which key Arsenal star is snubbed?",
    url: "https://www.dailymail.co.uk/sport/football/article-15422363/Morgan-Rogers-earns-spot-attack-alongside-two-England-team-mates-Aston-Villa-dominate-midfield-key-Arsenal-star-SNUBBED-Stats-boffins-reveal-combined-Gunners-vs-Villa-XI.html",
    image: "/images/articles/morgan-rogers.jpg",
    imagePosition: "50% 22%",
    tone: "aqua",
  },
];

export const moreWriting: {
  outlet: string;
  brand: BrandId;
  date: string;
  title: string;
  url: string;
}[] = [
  {
    outlet: "The Spurs Web",
    brand: "the-spurs-web",
    date: "Mar 2026",
    title: "Six managers Tottenham Hotspur could turn to if Igor Tudor leaves this week",
    url: "https://www.spurs-web.com/spurs-news/six-managers-tottenham-hotspur-could-turn-to-if-igor-tudor-leaves-this-week/",
  },
  {
    outlet: "The Spurs Web",
    brand: "the-spurs-web",
    date: "Feb 2026",
    title: "10 players Tottenham should move on to raise £120m summer war chest",
    url: "https://www.spurs-web.com/spurs-news/10-players-tottenham-should-look-to-move-on-to-raise-120m-this-summer/",
  },
  {
    outlet: "The Spurs Web",
    brand: "the-spurs-web",
    date: "Feb 2026",
    title: "Cristian Romero out, Luka Vuskovic in? Why Tottenham need a defensive change",
    url: "https://www.spurs-web.com/tottenham-hotspur-fan-articles/cristian-romero-out-luka-vuskovic-in-why-tottenham-need-a-defensive-change/",
  },
  {
    outlet: "The Spurs Web",
    brand: "the-spurs-web",
    date: "Feb 2026",
    title: "Mauricio Pochettino’s iconic 2016/17 Tottenham team: Where are they now?",
    url: "https://www.spurs-web.com/spurs-news/mauricio-pochettinos-iconic-2016-17-tottenham-team-where-are-they-now/",
  },
  {
    outlet: "Concrete UEA",
    brand: "concrete-uea",
    date: "Nov 2025",
    title: "Foreign students exploited by housing agencies",
    url: "https://concreteuea.co.uk/2025/11/19/foreign-students-exploited-by-housing-agencies/",
  },
  {
    outlet: "UEA Journalism",
    brand: "uea-journalism",
    date: "Jan 2026",
    title: "Norwich City 5–0 West Brom: post-match report",
    url: "https://ueajournalism.com/2026/01/21/it-is-a-generational-result-norwich-city-fans-delighted-with-5-0-win/",
  },
];

export interface Role {
  dates: string;
  org: string;
  role: string;
  current?: boolean;
  stats?: { value: string; label: string }[];
  bullets: string[];
}

export const roles: Role[] = [
  {
    dates: "Jun 2026 – now",
    org: "High Performance",
    role: "Social Producer",
    current: true,
    stats: [
      { value: "10.8M", label: "avg monthly views on Untapped, 2026" },
      { value: "Top 2", label: "months in HP’s social history, his first two" },
    ],
    bullets: [
      "Leads social for Untapped with Spencer Matthews; previously High Performance Podcast and HP Business.",
      "Finds the standout moments in long-form interviews, then cuts, hooks and captions them for Instagram, Facebook and TikTok.",
      "Tracks reach, watch time and retention in Meta Business Suite and TikTok Studio to shape what gets made next.",
    ],
  },
  {
    dates: "Apr 2026",
    org: "The Times",
    role: "Sports desk · Work experience",
    bullets: [
      "Research, fact-checking and editorial prep for features and match coverage, including a bylined feature.",
    ],
  },
  {
    dates: "Feb – May 2026",
    org: "The Spurs Web",
    role: "Freelance writer",
    bullets: ["Pitched, researched and wrote SEO-optimised articles around matches and club news."],
  },
  {
    dates: "Dec 2025 – Jan 2026",
    org: "Daily Mail Sport",
    role: "Work experience",
    bullets: [
      "Wrote and published digital sports articles and contributed to live blogs during breaking news.",
    ],
  },
];

export const education = [
  {
    course: "MA Broadcast & Digital Journalism",
    place: "University of East Anglia",
    short: "University of East Anglia",
    years: "2025–2026",
  },
  {
    course: "BA American History (2:1)",
    place: "University of East Anglia",
    short: "UEA",
    years: "2022–2025",
  },
];

export const skills = [
  {
    group: "Video & creative",
    items: ["Premiere Pro", "OpusClip", "Canva", "Audition", "9:16 editing"],
  },
  {
    group: "Social & analytics",
    items: ["Meta Business Suite", "TikTok Studio", "Watch time", "Retention", "Reach"],
  },
  {
    group: "Editorial",
    items: ["Hooks & captions", "Copywriting", "Research", "Fact-checking", "SEO"],
  },
];

export const radioTracks = [
  { title: "Cost of Living for Students", src: "/cost%20of%20living%20package%20radio.mp3" },
  { title: "Mental Health Day at Carrow Road Stadium", src: "/mental%20health%20radio%20package.m4a" },
  { title: "Potential Social Media Ban for Students", src: "/social%20media%20radio%20package.m4a" },
];
