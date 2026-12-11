import { getBrands } from "../data/brands";
import LogoSlot from "./LogoSlot";

export default function LogoBand() {
  const brands = getBrands();
  return (
    <section
      aria-labelledby="logo-band-title"
      className="border-y-[2.5px] border-ink bg-royal"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3.5 px-5 py-6 md:gap-4 md:px-10 md:py-7">
        <h2
          id="logo-band-title"
          className="m-0 text-[17px] font-extrabold text-white md:text-lg"
        >
          Produced for &amp; published in
        </h2>
        <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 sm:grid-cols-3 md:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] md:gap-3">
          {brands.map((b) => (
            <li
              key={b.id}
              className={`h-[58px] overflow-hidden rounded-[14px] border-2 border-ink bg-white text-[13px] font-semibold md:h-[72px] md:rounded-[18px] md:border-[2.5px] ${
                !b.logo
                  ? "border-dashed"
                  : // Squarer marks (crest, badge) get less padding so they read at tile size.
                    (b.logo.width ?? 4) / (b.logo.height ?? 1) < 2.5
                    ? "p-1.5"
                    : "p-3"
              }`}
            >
              <LogoSlot name={b.name} logo={b.logo} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
