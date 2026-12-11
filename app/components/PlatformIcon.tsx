import { Facebook, Instagram, type LucideProps } from "lucide-react";
import type { Platform } from "../data/clips";

/** TikTok's note, drawn on Lucide's 24px grid and 2px stroke so it matches the others. */
function TikTok({ size = 24, strokeWidth = 2, ...rest }: LucideProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      <path d="M9 12a4 4 0 1 0 4 4V2a5 5 0 0 0 5 5" />
    </svg>
  );
}

const ICONS: Record<Platform, (p: LucideProps) => React.ReactNode> = {
  Instagram: (p) => <Instagram {...p} />,
  Facebook: (p) => <Facebook {...p} />,
  TikTok: (p) => <TikTok {...p} />,
};

/** A platform's icon. Decorative: the caller supplies the accessible name. */
export default function PlatformIcon({ platform, ...props }: { platform: Platform } & LucideProps) {
  return ICONS[platform]({ "aria-hidden": true, ...props });
}
