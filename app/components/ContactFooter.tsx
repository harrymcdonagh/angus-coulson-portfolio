import Image from "next/image";
import { EMAIL, LINKEDIN } from "../data/content";

export default function ContactFooter() {
  const btn =
    "press rounded-full border-[2.5px] border-ink p-4 text-center text-base text-ink no-underline hover:text-ink md:px-[26px] md:text-[15px]";
  return (
    <footer id="contact" className="on-royal border-t-[2.5px] border-ink bg-royal text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 pt-10 pb-12 md:flex-row md:flex-wrap md:items-center md:gap-12 md:px-10 md:py-20">
        <div className="zoom-frame relative order-first aspect-[4/3] w-full min-w-0 rounded-[22px] border-[2.5px] border-ink shadow-pop-5 md:order-last md:flex-[1_1_340px] md:rounded-[28px] md:shadow-pop-8">
          <Image
            src="/images/at-work.jpeg"
            alt="Angus reporting on location with a microphone and headphones"
            fill
            sizes="(min-width: 768px) 480px, 100vw"
            className="rounded-[20px] object-cover object-[65%_40%] md:rounded-[26px]"
          />
        </div>

        <div className="flex min-w-0 flex-col gap-5 md:flex-[999_1_520px] md:gap-6">
          <h2 className="m-0 text-xl font-extrabold md:text-[22px]">Got a show that needs clipping?</h2>
          <a
            href={`mailto:${EMAIL}`}
            className="font-display text-[25px] leading-[1.05] font-extrabold tracking-[-0.02em] [overflow-wrap:anywhere] text-white no-underline decoration-sun decoration-[3px] hover:underline md:text-[clamp(32px,4vw,54px)] md:tracking-[-0.04em]"
          >
            {EMAIL}
          </a>
          <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:gap-3.5">
            <a href={`mailto:${EMAIL}`} className={`${btn} bg-cornflower font-extrabold`}>
              Email Angus
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn} bg-white font-bold`}
            >
              Message on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
