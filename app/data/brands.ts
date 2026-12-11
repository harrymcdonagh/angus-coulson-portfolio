// Server-only: reads the filesystem at build time. Import from server components.
import fs from "node:fs";
import path from "node:path";
import type { ShowId } from "./clips";

export type BrandId =
  | ShowId
  | "the-times"
  | "daily-mail-sport"
  | "the-spurs-web"
  | "concrete-uea"
  | "uea-journalism";

export interface LogoAsset {
  src: string;
  /** Intrinsic size when known (PNG), so layout reserves the right box. */
  width?: number;
  height?: number;
}

export interface Brand {
  id: BrandId;
  name: string;
  /** Full logo, dark on light: public/logos/<id>.(svg|png|webp). */
  logo: LogoAsset | null;
  /** White icon for dark chips: public/logos/<id>-icon-white.(svg|png|webp). */
  icon: LogoAsset | null;
}

/** Logo band order. `inBand: false` brands only appear next to their articles. */
const BRAND_LIST: { id: BrandId; name: string; inBand?: false }[] = [
  { id: "untapped", name: "Untapped" },
  { id: "high-performance", name: "High Performance" },
  { id: "hp-business", name: "High Performance Business" },
  { id: "the-times", name: "The Times" },
  { id: "daily-mail-sport", name: "Daily Mail Sport" },
  { id: "the-spurs-web", name: "The Spurs Web" },
  { id: "concrete-uea", name: "Concrete" },
  { id: "uea-journalism", name: "UEA Journalism", inBand: false },
];

const EXTENSIONS = ["svg", "png", "webp"];

/** Width and height from a PNG's IHDR chunk. */
function pngSize(file: string): { width: number; height: number } | undefined {
  const fd = fs.openSync(file, "r");
  try {
    const buf = Buffer.alloc(24);
    fs.readSync(fd, buf, 0, 24, 0);
    if (buf.readUInt32BE(12) !== 0x49484452) return undefined; // "IHDR"
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  } finally {
    fs.closeSync(fd);
  }
}

/** Width and height from an SVG's viewBox (or width/height attributes). */
function svgSize(file: string): { width: number; height: number } | undefined {
  const head = fs.readFileSync(file, "utf8").slice(0, 2000);
  const vb = head.match(/viewBox="[\d.\s-]*?([\d.]+)[\s,]+([\d.]+)"/);
  if (vb) return { width: Math.round(+vb[1]), height: Math.round(+vb[2]) };
  const w = head.match(/\bwidth="([\d.]+)"/);
  const h = head.match(/\bheight="([\d.]+)"/);
  return w && h ? { width: Math.round(+w[1]), height: Math.round(+h[1]) } : undefined;
}

function resolveAsset(name: string): LogoAsset | null {
  for (const ext of EXTENSIONS) {
    const file = path.join(process.cwd(), "public", "logos", `${name}.${ext}`);
    if (!fs.existsSync(file)) continue;
    const size = ext === "png" ? pngSize(file) : ext === "svg" ? svgSize(file) : undefined;
    return { src: `/logos/${name}.${ext}`, ...size };
  }
  return null;
}

function toBrand(b: (typeof BRAND_LIST)[number]): Brand {
  return {
    id: b.id,
    name: b.name,
    logo: resolveAsset(b.id),
    icon: resolveAsset(`${b.id}-icon-white`),
  };
}

/** Brands shown in the "Produced for & published in" band, in order. */
export function getBrands(): Brand[] {
  return BRAND_LIST.filter((b) => b.inBand !== false).map(toBrand);
}

export function getBrand(id: BrandId): Brand {
  return toBrand(BRAND_LIST.find((b) => b.id === id)!);
}
