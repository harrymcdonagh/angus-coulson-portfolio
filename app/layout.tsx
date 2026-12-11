import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { allClipViews, rankedClips } from "./data/clips";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const title = "Angus Coulson — Social producer for podcasts and sport";
const description =
  `I work across podcasts, turning long-form conversations and big moments into short-form social content. My top ${rankedClips.length} clips have generated ${Math.floor(allClipViews / 1_000_000)}M+ views.`;

export const viewport: Viewport = {
  themeColor: "#fff6e9",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://anguscoulson.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [
      {
        url: "/images/at-work.jpeg",
        width: 1170,
        height: 826,
        alt: "Angus Coulson reporting on location with a microphone and headphones",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/at-work.jpeg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${bricolage.variable} ${inter.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-[60] rounded-full border-[2.5px] border-ink bg-sun px-5 py-3 font-bold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
