import { allClipViews, heroClips, rankedClips, type ShowId } from "../data/clips";
import { getBrand, type LogoAsset } from "../data/brands";
import HeroCarousel from "./HeroCarousel";

const viewsHeadline = `${Math.floor(allClipViews / 1_000_000)}M+ views`; // "21M+ views"
const clipCount = rankedClips.length; // 11

function Buttons({ stacked = false }: { stacked?: boolean }) {
  const base =
    "press rounded-full border-[2.5px] border-ink text-center no-underline " +
    (stacked ? "p-4 text-base" : "px-[26px] py-4 text-[15px]");
  return (
    <div className={stacked ? "flex flex-col gap-3" : "flex flex-wrap gap-3.5"}>
      <a href="#clips" className={`${base} bg-cornflower font-extrabold`}>
        Watch the clips
      </a>
      <a href="#writing" className={`${base} bg-white font-bold`}>
        Read the writing
      </a>
    </div>
  );
}

const Intro = ({ withViews }: { withViews: boolean }) => (
  <>
    I find the moment in a two-hour conversation that millions will watch, then cut, hook and
    caption it for Instagram, Facebook and TikTok.
    {withViews && (
      <>
        {" "}
        My top {clipCount} clips alone have <strong className="text-ink tabular">{viewsHeadline}</strong>.
      </>
    )}
  </>
);

export default function Hero() {
  const shows: ShowId[] = ["untapped", "high-performance", "hp-business"];
  const logos = Object.fromEntries(
    shows.map((id) => {
      const b = getBrand(id);
      return [id, { name: b.name, logo: b.logo, icon: b.icon }];
    }),
  ) as Record<ShowId, { name: string; logo: LogoAsset | null; icon: LogoAsset | null }>;

  return (
    <header
      id="top"
      className="mx-auto flex max-w-[1200px] flex-col gap-[18px] px-5 pt-7 pb-10 md:flex-row md:flex-wrap md:items-center md:gap-12 md:px-10 md:pt-16 md:pb-[88px]"
    >
      <div className="flex min-w-0 flex-col gap-[18px] md:flex-[999_1_360px] md:gap-6">
        <h1 className="m-0 text-[40px] leading-[1.04] font-extrabold tracking-[-0.04em] md:text-[52px]">
          Social producer for{" "}
          <span className="inline-block rounded-xl border-[2.5px] border-ink bg-sun px-2 md:rounded-2xl md:border-[3px] md:px-3">
            podcasts
          </span>{" "}
          and sport
        </h1>

        {/* Phone: the one-line fact leads into the clips */}
        <p className="m-0 text-[17px] leading-normal text-ink-soft md:hidden">
          My top {clipCount} clips alone have <strong className="text-ink tabular">{viewsHeadline}</strong>.
          Here are the top five.
        </p>

        {/* Desktop & tablet: full intro and buttons */}
        <p className="m-0 hidden max-w-[520px] text-xl leading-[1.55] text-ink-soft md:block">
          <Intro withViews />
        </p>
        <div className="hidden md:block">
          <Buttons />
        </div>
      </div>

      <div className="mt-1.5 flex min-w-0 flex-col md:mt-0 md:flex-[1_1_680px]">
        <HeroCarousel clips={heroClips} logos={logos} />
      </div>

      {/* Phone: intro and full-width buttons after the clips */}
      <p className="m-0 mt-2 text-[17px] leading-[1.55] text-ink-soft md:hidden">
        <Intro withViews={false} />
      </p>
      <div className="md:hidden">
        <Buttons stacked />
      </div>
    </header>
  );
}
