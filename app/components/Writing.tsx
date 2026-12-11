import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { dailyMailFeatures, moreWriting, timesFeature } from "../data/content";
import { getBrand } from "../data/brands";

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

export default function Writing() {
  const times = timesFeature;
  const TimesTag = times.url ? "a" : "div";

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
        {/* The Times feature */}
        <TimesTag
          {...(times.url ? { href: times.url, target: "_blank", rel: "noopener noreferrer" } : {})}
          className={`group flex min-w-0 flex-col gap-3 rounded-[26px] border-[2.5px] border-ink bg-sun p-3 no-underline shadow-pop-5 md:flex-[999_1_560px] md:gap-3.5 md:rounded-[32px] md:p-[18px] md:shadow-pop-8 ${
            times.url ? "press [--pop:5px] md:[--pop:8px]" : ""
          }`}
        >
          <ArticleImage
            src={times.image}
            alt=""
            ground="bg-white"
            label="Feature image"
            className="aspect-[16/10] w-full rounded-2xl border-2 md:aspect-video md:rounded-[20px] md:border-[2.5px]"
          />
          <div className="flex flex-col gap-1.5 px-1.5 pb-2 md:gap-2.5 md:px-2 md:pb-2.5">
            <h3 className="m-0 text-2xl leading-[1.12] font-extrabold tracking-[-0.02em] md:text-[34px] md:leading-[1.08] md:tracking-[-0.03em]">
              {times.title}
            </h3>
            <div className="text-[13px] font-bold">
              {times.outlet} · {times.date} · In print
            </div>
            <p className="m-0 hidden text-[15px] leading-normal font-medium md:block">
              {times.standfirst}
            </p>
          </div>
          {times.url && <NewTab />}
        </TimesTag>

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
                <h3 className="m-0 font-sans text-[15px] leading-[1.3] font-bold transition-colors duration-200 group-hover:text-royal md:text-lg">
                  {a.title}
                </h3>
                <div className="text-xs font-bold md:text-[13px]">
                  {a.outlet} · {a.date}
                </div>
              </div>
              <NewTab />
            </a>
          ))}
        </div>
      </div>

      {/* More writing */}
      <div className="rounded-[22px] border-[2.5px] border-ink bg-white px-4 py-1 md:rounded-[28px] md:px-7 md:py-2">
        <h3 className="sr-only">More writing</h3>
        <ul className="m-0 list-none p-0">
          {moreWriting.map((a) => {
            const { logo } = getBrand(a.brand);
            return (
            <li key={a.url} className="border-b-2 border-divider last:border-b-0">
              <a
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[48px_minmax(0,1fr)_36px] items-center gap-x-3 gap-y-1 py-3.5 no-underline md:grid-cols-[128px_56px_minmax(0,1fr)_44px] md:gap-x-3 md:py-[18px]"
              >
                {/* Publication logo: between the publication and the title on desktop,
                    beside the title and meta on phones. Decorative: the name is in text. */}
                <span
                  aria-hidden="true"
                  className="col-start-1 row-span-2 row-start-1 flex h-9 items-center justify-center md:col-start-2 md:row-span-1 md:h-10"
                >
                  {logo && (
                    // eslint-disable-next-line @next/next/no-img-element -- small static logo, intrinsic size set
                    <img
                      src={logo.src}
                      width={logo.width}
                      height={logo.height}
                      alt=""
                      loading="lazy"
                      className="max-h-full w-auto max-w-full object-contain"
                    />
                  )}
                </span>
                <span className="col-start-2 row-start-2 flex gap-1 text-xs font-bold text-ink-muted md:col-start-1 md:row-start-1 md:flex-col md:gap-0.5 md:font-normal">
                  <span className="md:text-sm md:font-extrabold md:text-ink">{a.outlet}</span>
                  <span aria-hidden="true" className="md:hidden">
                    ·
                  </span>
                  <span>{a.date}</span>
                </span>
                <span className="col-start-2 row-start-1 text-[15px] leading-[1.35] font-semibold transition-colors duration-200 group-hover:text-royal md:col-start-3 md:row-start-1 md:text-[17px]">
                  {a.title}
                  <NewTab />
                </span>
                <span
                  aria-hidden="true"
                  className="col-start-3 row-span-2 row-start-1 flex size-9 items-center justify-center rounded-xl border-2 border-ink bg-sun transition-transform duration-200 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:col-start-4 md:row-span-1 md:row-start-1 md:ml-2 md:size-11 md:rounded-[14px]"
                >
                  <ArrowUpRight size={18} strokeWidth={2.5} />
                </span>
              </a>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
