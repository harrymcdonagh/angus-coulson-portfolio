// Server-only: reads the filesystem at build time. Import from server components.
import fs from "node:fs";
import path from "node:path";
import type { ShowId } from "./clips";

export type BrandId =
  | ShowId
  | "the-times"
  | "daily-mail-sport"
  | "the-spurs-web";

export interface Brand {
  id: BrandId;
  name: string;
  /** Resolved at build time from public/logos/<id>.(svg|png|webp). */
  logo: string | null;
}

/** Logo band order. */
const BRAND_LIST: { id: BrandId; name: string }[] = [
  { id: "untapped", name: "Untapped" },
  { id: "high-performance", name: "High Performance" },
  { id: "hp-business", name: "HP Business" },
  { id: "the-times", name: "The Times" },
  { id: "daily-mail-sport", name: "Daily Mail Sport" },
  { id: "the-spurs-web", name: "The Spurs Web" },
];

const EXTENSIONS = ["svg", "png", "webp"];

function resolveLogo(id: BrandId): string | null {
  for (const ext of EXTENSIONS) {
    const file = path.join(process.cwd(), "public", "logos", `${id}.${ext}`);
    if (fs.existsSync(file)) return `/logos/${id}.${ext}`;
  }
  return null;
}

export function getBrands(): Brand[] {
  return BRAND_LIST.map((b) => ({ ...b, logo: resolveLogo(b.id) }));
}

export function getBrand(id: BrandId): Brand {
  return getBrands().find((b) => b.id === id)!;
}
