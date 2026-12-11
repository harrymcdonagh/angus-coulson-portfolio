import {
  clipLabel,
  clipsForShow,
  formatCompact,
  totalViews,
  type ShowId,
} from "../data/clips";
import { getBrand } from "../data/brands";
import ClipRow from "./ClipRow";
import ClipTile from "./ClipTile";

interface ShowBlock {
  id: ShowId;
  name: string;
  line?: string;
  stat: string;
  statLabel: string;
  bg: string;
  tileMin: string;
  /** Height of the logo when it stands in for the title. */
  logoHeight: string;
  /** Words that follow the logo in the title (the logo says the rest). */
  logoSuffix?: string;
}

const hp = clipsForShow("high-performance");
const hpb = clipsForShow("hp-business");

/** Locked order: Untapped, High Performance, HP Business. */
const blocks: ShowBlock[] = [
  {
    id: "untapped",
    name: "Untapped with Spencer Matthews",
    line: "Lead social producer since June 2026",
    stat: "10.8M",
    statLabel: "avg monthly views, 2026",
    bg: "bg-aqua",
    tileMin: "md:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] md:gap-4",
    logoHeight: "h-10 md:h-14",
    logoSuffix: "with Spencer Matthews",
  },
  {
    id: "high-performance",
    name: "The High Performance Podcast",
    line: "My first two months on its socials were the two biggest in the brand’s history.",
    stat: formatCompact(totalViews(hp)), // 20.6M
    statLabel: `views from ${hp.length} clips`,
    bg: "bg-cornflower",
    tileMin: "md:grid-cols-[repeat(auto-fill,minmax(130px,1fr))] md:gap-3.5",
    logoHeight: "h-7 md:h-10",
  },
  {
    id: "hp-business",
    name: "High Performance Business",
    stat: formatCompact(totalViews(hpb)), // 609K
    statLabel: `views from ${hpb.length} clips · Instagram`,
    bg: "bg-sky",
    tileMin: "md:grid-cols-[repeat(auto-fill,minmax(130px,1fr))] md:gap-3.5",
    logoHeight: "h-10 md:h-14",
  },
];

/** Tile grounds cycle through the palette, as in the design. */
const tones = ["bg-cornflower", "bg-royal", "bg-sky", "bg-sun", "bg-aqua"];

export default function ShowBlocks() {
  return (
    <section
      id="clips"
      aria-labelledby="clips-title"
      className="mx-auto flex max-w-[1200px] flex-col gap-6 pt-14 pb-6 md:gap-7 md:px-10 md:pt-24 md:pb-12"
    >
      <div className="flex flex-col gap-2 px-5 md:mb-3 md:gap-3 md:px-0">
        <h2
          id="clips-title"
          className="m-0 text-4xl leading-[1.05] font-extrabold tracking-[-0.035em] md:text-6xl md:tracking-[-0.04em]"
        >
          Clips, show by show{" "}
          <span className="hidden rounded-full border-[2.5px] border-ink bg-sun px-3 py-1.5 align-middle font-sans text-lg font-bold tracking-normal md:inline-block">
            short form
          </span>
        </h2>
        <p className="m-0 max-w-[560px] text-[17px] leading-normal text-ink-soft md:text-xl md:leading-[1.55]">
          A selection of my most popular clips from each show.
        </p>
      </div>

      {blocks.map((block) => {
        const list = clipsForShow(block.id);
        const isUntapped = block.id === "untapped";
        const { logo } = getBrand(block.id);
        return (
          <article
            key={block.id}
            aria-labelledby={`show-${block.id}`}
            className={`mx-5 flex flex-col gap-[18px] overflow-hidden rounded-[28px] border-[2.5px] border-ink py-[22px] shadow-pop-5 md:mx-0 md:gap-6 md:rounded-[36px] md:p-8 md:shadow-pop-8 ${block.bg}`}
          >
            <div className="flex flex-col gap-1 px-5 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-5 md:px-0">
              <div className="flex max-w-[600px] flex-col gap-1 md:gap-2">
                <h3
                  id={`show-${block.id}`}
                  className="m-0 text-2xl leading-[1.15] font-extrabold tracking-[-0.02em] md:text-4xl md:tracking-[-0.03em]"
                >
                  {logo ? (
                    // The show's logo is the title; its name is the alt text.
                    <span className="flex flex-wrap items-end gap-x-3 gap-y-2">
                      {/* eslint-disable-next-line @next/next/no-img-element -- static logo, intrinsic size set */}
                      <img
                        src={logo.src}
                        width={logo.width}
                        height={logo.height}
                        alt={block.logoSuffix ? block.name.replace(` ${block.logoSuffix}`, "") : block.name}
                        className={`block w-auto max-w-full ${block.logoHeight}`}
                      />
                      {block.logoSuffix && (
                        <span className="text-lg leading-none md:text-2xl">{block.logoSuffix}</span>
                      )}
                    </span>
                  ) : (
                    block.name
                  )}
                </h3>
                {block.line && (
                  <p
                    className={`m-0 text-sm md:text-[15px] ${
                      isUntapped ? "font-semibold" : "leading-[1.45] font-medium md:leading-normal"
                    }`}
                  >
                    {block.line}
                  </p>
                )}
              </div>
              <div className="mt-2.5 flex items-baseline gap-2.5 md:mt-0 md:block md:text-right">
                <div className="font-display text-[40px] leading-none font-extrabold tracking-[-0.04em] tabular md:text-[52px]">
                  {block.stat}
                </div>
                <div className="text-sm font-semibold">{block.statLabel}</div>
              </div>
            </div>

            {/* Phone: horizontal snap row with a scroll bar. Desktop: grid. */}
            <ClipRow
              className={`scroll-row flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 after:block after:w-2 after:shrink-0 after:content-[''] md:grid md:after:hidden md:snap-none md:overflow-visible md:p-0 ${block.tileMin}`}
            >
              {list.map((clip, i) => (
                <ClipTile
                  key={clip.slug}
                  clip={clip}
                  label={clipLabel(clip, i)}
                  tone={isUntapped ? "bg-white" : tones[i % tones.length]}
                />
              ))}
            </ClipRow>
          </article>
        );
      })}
    </section>
  );
}
