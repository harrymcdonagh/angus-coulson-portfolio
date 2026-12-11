import Image from "next/image";
import { Download } from "lucide-react";
import { education, roles, skills } from "../data/content";

function CvButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="/cv.pdf"
      download="Angus-Coulson-CV.pdf"
      className={`press items-center justify-center gap-2.5 rounded-full border-[2.5px] border-ink bg-white font-bold no-underline ${className}`}
    >
      Download full CV
      <Download size={18} strokeWidth={2.5} aria-hidden="true" />
    </a>
  );
}

function Portrait({ className, sizes }: { className: string; sizes: string }) {
  return (
    <div className={`zoom-frame relative aspect-square border-[2.5px] border-ink ${className}`}>
      <Image
        src="/images/headshot-cropped.jpg"
        alt="Angus Coulson"
        fill
        sizes={sizes}
        className="object-cover object-[50%_10%]"
      />
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto flex max-w-[1200px] flex-col gap-[22px] px-5 pt-8 pb-12 md:gap-10 md:px-10 md:pt-6 md:pb-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2
          id="experience-title"
          className="m-0 text-4xl leading-[1.05] font-extrabold tracking-[-0.035em] md:text-6xl md:tracking-[-0.04em]"
        >
          Experience
        </h2>
        <CvButton className="hidden px-6 py-[15px] text-[15px] md:inline-flex" />
      </div>

      {/* Phone: portrait thumbnail beside education */}
      <div className="grid grid-cols-[108px_minmax(0,1fr)] items-center gap-4 md:hidden">
        <Portrait className="size-[108px] rounded-[20px] shadow-pop-4" sizes="108px" />
        <div className="flex flex-col gap-1">
          {education.map((e, i) => (
            <div key={e.course} className={i > 0 ? "mt-1.5" : undefined}>
              <div className="text-[15px] font-bold">{e.course}</div>
              <div className="text-[13px] text-ink-soft">
                {e.short} · {e.years}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-[22px] md:flex-row md:flex-wrap md:items-start md:gap-12">
        <ol className="m-0 ml-2 flex min-w-0 list-none flex-col border-l-[2.5px] border-ink p-0 md:ml-0 md:flex-[999_1_600px] md:border-l-0">
          {roles.map((r) => (
            <li
              key={r.org}
              className="relative flex flex-col gap-2 pb-7 pl-[22px] md:grid md:grid-cols-[150px_28px_minmax(0,1fr)] md:gap-4 md:p-0"
            >
              {/* Phone dot on the left rule */}
              <span
                aria-hidden="true"
                className={`absolute top-0.5 -left-2.5 size-4 rounded-full border-[2.5px] border-ink md:hidden ${
                  r.current ? "bg-cornflower" : "bg-white"
                }`}
              />
              <div className="text-xs font-bold text-ink-muted md:pt-1 md:text-[13px] md:leading-normal md:text-ink">
                {r.dates}
              </div>
              {/* Desktop dot and rule */}
              <div aria-hidden="true" className="hidden flex-col items-center md:flex">
                <span
                  className={`mt-1 size-[18px] shrink-0 rounded-full border-[2.5px] border-ink ${
                    r.current ? "bg-cornflower" : "bg-white"
                  }`}
                />
                <span className="w-[2.5px] flex-1 bg-ink" />
              </div>
              <div className="flex flex-col gap-2 md:gap-2.5 md:pb-10">
                <div className="flex flex-wrap items-center gap-2 md:gap-2.5">
                  <h3 className="m-0 text-[22px] font-extrabold tracking-[-0.02em] md:text-[26px]">
                    {r.org}
                  </h3>
                  {r.current && (
                    <span className="rounded-full border-2 border-ink bg-aqua px-[9px] py-[3px] text-xs font-extrabold md:px-2.5 md:py-1">
                      Now
                    </span>
                  )}
                </div>
                <div className="text-sm font-semibold text-ink-soft md:text-[15px]">{r.role}</div>
                {r.stats && (
                  <div className="grid grid-cols-2 gap-2.5 md:flex md:flex-wrap md:gap-3">
                    {r.stats.map((s) => (
                      <div
                        key={s.value}
                        className="rounded-2xl border-2 border-ink bg-sun p-3 md:min-w-40 md:flex-[1_1_160px] md:rounded-[18px] md:border-[2.5px] md:px-4 md:py-3.5"
                      >
                        <div className="font-display text-2xl font-extrabold tabular md:text-[30px]">
                          {s.value}
                        </div>
                        <div className="text-xs leading-[1.35] font-medium md:text-[13px]">{s.label}</div>
                      </div>
                    ))}
                  </div>
                )}
                <ul className="m-0 flex list-disc flex-col gap-1.5 pl-[18px] text-[15px] leading-normal text-ink-soft md:leading-[1.55]">
                  {r.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <aside
          aria-label="Education and skills"
          className="flex min-w-0 flex-col gap-3.5 rounded-3xl border-[2.5px] border-ink bg-sky p-[18px] shadow-pop-5 md:flex-[1_1_300px] md:gap-7 md:rounded-[32px] md:p-7 md:shadow-pop-8"
        >
          <Portrait className="hidden w-full rounded-[22px] md:block" sizes="320px" />

          <div className="hidden flex-col gap-3.5 md:flex">
            <h3 className="m-0 text-[22px] font-extrabold">Education</h3>
            {education.map((e) => (
              <div key={e.course}>
                <div className="text-base font-bold">{e.course}</div>
                <div className="text-sm font-medium">
                  {e.place} · {e.years}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3.5 md:gap-4">
            <h3 className="m-0 text-xl font-extrabold md:text-[22px]">Skills &amp; tools</h3>
            {skills.map((g) => (
              <div key={g.group} className="flex flex-col gap-1.5 md:gap-2">
                <h4 className="m-0 text-[13px] font-extrabold md:text-sm">{g.group}</h4>
                <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border-2 border-ink bg-white px-[9px] py-[5px] text-xs font-semibold md:px-2.5 md:py-1.5 md:text-[13px]"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <CvButton className="flex p-4 text-base md:hidden" />
    </section>
  );
}
