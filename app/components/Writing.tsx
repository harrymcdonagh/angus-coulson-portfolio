import Image from "next/image";
import { ArrowUpRight, Newspaper } from "lucide-react";
import {
  dailyMailFeatures,
  featuredArticle,
  moreWriting,
  timesFeature,
} from "../data/content";
import { type BrandId, getBrand } from "../data/brands";

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

/**
 * Article image, in full colour (zooms slightly on hover of the card).
 * Without an image, a labelled placeholder.
 */
function ArticleImage({
  src,
  alt,
  position,
  ground,
  label,
  hideLabelOnPhone = false,
  className,
}: {
  src: string | null;
  alt: string;
  position?: string;
  ground: string;
  label?: string;
  hideLabelOnPhone?: boolean;
  className: string;
}) {
  return (
    <div
      className={`zoom-frame relative flex items-center justify-center border-ink text-[13px] font-semibold md:text-sm ${ground} ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 600px, 100vw"
          style={position ? { objectPosition: position } : undefined}
          className="object-cover"
        />
      ) : (
        label && (
          <span aria-hidden="true" className={hideLabelOnPhone ? "hidden md:inline" : undefined}>
            {label}
          </span>
        )
      )}
    </div>
  );
}

/** A publication's logo. Decorative: the name is always in text beside it. */
function PubLogo({ brand, className }: { brand: BrandId; className: string }) {
  const { logo } = getBrand(brand);
  if (!logo) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small static logo, intrinsic size set
    <img
      src={logo.src}
      width={logo.width}
      height={logo.height}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={`w-auto max-w-full object-contain ${className}`}
    />
  );
}

/** Logo, then "Outlet · date": sits above the title on every card. */
function PubMeta({
  brand,
  outlet,
  date,
  className = "",
}: {
  brand: BrandId;
  outlet: string;
  date: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold md:text-[13px] ${className}`}
    >
      <PubLogo brand={brand} className="h-5 shrink-0" />
      <span className="whitespace-nowrap">
        {outlet} · {date}
      </span>
    </div>
  );
}

export default function Writing() {
  const feature = featuredArticle;
  const times = timesFeature;

  return (
    <section
      id="writing"
      aria-labelledby="writing-title"
      className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 pt-10 pb-6 md:gap-8 md:px-10 md:py-[72px]"
    >
      <h2
        id="writing-title"
        className="m-0 text-4xl leading-[1.05] font-extrabold tracking-[-0.035em] md:text-6xl md:tracking-[-0.04em]"
      >
        Writing{" "}
        <span className="hidden rounded-full border-[2.5px] border-ink bg-sky px-3 py-1.5 align-middle font-sans text-lg font-bold tracking-normal md:inline-block">
          long form
        </span>
      </h2>

      <div className="flex flex-col gap-5 md:flex-row md:flex-wrap md:gap-7">
        {/* Featured article */}
        <a
          href={feature.url ?? undefined}
          target="_blank"
          rel="noopener noreferrer"
          className="group press flex min-w-0 flex-col gap-3 rounded-[26px] border-[2.5px] border-ink bg-sun p-3 no-underline [--pop:5px] md:flex-[999_1_560px] md:gap-3.5 md:rounded-[32px] md:p-[18px] md:[--pop:8px]"
        >
          <ArticleImage
            src={feature.image}
            position={feature.imagePosition}
            alt=""
            ground="bg-white"
            label="Feature image"
            className="aspect-[16/10] w-full rounded-2xl border-2 md:aspect-video md:rounded-[20px] md:border-[2.5px]"
          />
          <div className="flex flex-col gap-2 px-1.5 pb-2 md:gap-2.5 md:px-2 md:pb-2.5">
            <PubMeta brand={feature.brand} outlet={feature.outlet} date={feature.date} />
            <h3 className="m-0 text-2xl leading-[1.12] font-extrabold tracking-[-0.02em] transition-colors duration-200 group-hover:text-royal md:text-[34px] md:leading-[1.08] md:tracking-[-0.03em]">
              {feature.title}
            </h3>
            <p className="m-0 hidden text-[15px] leading-normal font-medium md:block">
              {feature.standfirst}
            </p>
          </div>
          <NewTab />
        </a>

        {/* Daily Mail Sport */}
        <div className="flex min-w-0 flex-col gap-5 md:flex-[1_1_340px] md:gap-6">
          {dailyMailFeatures.map((a) => (
            <a
              key={a.url}
              href={a.url ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="group press grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3 rounded-[22px] border-[2.5px] border-ink bg-white p-3 no-underline [--pop:4px] md:flex md:flex-col md:items-stretch md:rounded-[28px] md:p-3.5 md:[--pop:6px]"
            >
              <ArticleImage
                src={a.image}
                position={a.imagePosition}
                alt=""
                ground={a.tone === "royal" ? "bg-royal text-white" : "bg-aqua"}
                label="Article image"
                className="size-24 rounded-[14px] border-2 md:aspect-[16/8] md:h-auto md:w-full md:rounded-[18px]"
                hideLabelOnPhone
              />
              <div className="flex flex-col gap-1.5 md:gap-2 md:px-1.5 md:pb-1.5">
                <PubMeta brand={a.brand} outlet={a.outlet} date={a.date} />
                <h3 className="m-0 font-sans text-[15px] leading-[1.3] font-bold transition-colors duration-200 group-hover:text-royal md:text-lg">
                  {a.title}
                </h3>
              </div>
              <NewTab />
            </a>
          ))}
        </div>
      </div>

      {/* The Times: printed, not online, so this card is not a link */}
      <article className="grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3 rounded-[22px] border-[2.5px] border-ink bg-white p-3 shadow-pop-4 md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 md:rounded-[28px] md:p-3.5 md:shadow-pop-6">
        <ArticleImage
          src={times.image}
          alt=""
          ground="bg-cream"
          label="Feature image"
          className="size-24 rounded-[14px] border-2 md:aspect-[16/10] md:h-auto md:w-full md:rounded-[18px]"
          hideLabelOnPhone
        />
        <div className="flex min-w-0 flex-col items-start gap-1.5 md:gap-2.5 md:py-1">
          <PubMeta brand={times.brand} outlet={times.outlet} date={times.date} />
          <h3 className="m-0 font-sans text-[15px] leading-[1.3] font-bold md:font-display md:text-2xl md:leading-[1.15] md:font-extrabold md:tracking-[-0.02em]">
            {times.title}
          </h3>
          <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-sun px-2.5 py-1 text-xs leading-tight font-bold md:rounded-full md:text-[13px]">
            <Newspaper size={14} strokeWidth={2.5} aria-hidden="true" />
            Printed in The Times, not online
          </span>
        </div>
      </article>

      {/* More writing */}
      <div className="rounded-[22px] border-[2.5px] border-ink bg-white px-4 py-1 md:rounded-[28px] md:px-7 md:py-2">
        <h3 className="sr-only">More writing</h3>
        <ul className="m-0 list-none p-0">
          {moreWriting.map((a) => (
            <li key={a.url} className="border-b-2 border-divider last:border-b-0">
              {/* Order: logo, then outlet · date, then title */}
              <a
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[48px_minmax(0,1fr)_36px] items-center gap-x-3 gap-y-1 py-3.5 no-underline md:grid-cols-[56px_128px_minmax(0,1fr)_44px] md:gap-x-3 md:py-[18px]"
              >
                <span className="col-start-1 row-span-2 row-start-1 flex h-9 items-center justify-center md:row-span-1 md:h-10">
                  <PubLogo brand={a.brand} className="max-h-full" />
                </span>
                <span className="col-start-2 row-start-1 flex gap-1 text-xs font-bold text-ink-muted md:flex-col md:gap-0.5 md:font-normal">
                  <span className="md:text-sm md:font-extrabold md:text-ink">{a.outlet}</span>
                  <span aria-hidden="true" className="md:hidden">
                    ·
                  </span>
                  <span>{a.date}</span>
                </span>
                <span className="col-start-2 row-start-2 text-[15px] leading-[1.35] font-semibold transition-colors duration-200 group-hover:text-royal md:col-start-3 md:row-start-1 md:text-[17px]">
                  {a.title}
                  <NewTab />
                </span>
                <span
                  aria-hidden="true"
                  className="col-start-3 row-span-2 row-start-1 flex size-9 items-center justify-center rounded-xl border-2 border-ink bg-sun transition-transform duration-200 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:col-start-4 md:row-span-1 md:ml-2 md:size-11 md:rounded-[14px]"
                >
                  <ArrowUpRight size={18} strokeWidth={2.5} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
