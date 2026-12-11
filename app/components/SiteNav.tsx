"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";

const links = [
  { label: "Clips", href: "#clips" },
  { label: "Writing", href: "#writing" },
  { label: "Audio", href: "#audio" },
  { label: "Experience", href: "#experience" },
];

function Mark({ size = "lg" }: { size?: "lg" | "sm" }) {
  return (
    <span
      aria-hidden="true"
      className={
        size === "lg"
          ? "flex size-9 items-center justify-center rounded-xl border-[2.5px] border-ink bg-cornflower text-base text-ink"
          : "flex size-[34px] items-center justify-center rounded-[11px] border-2 border-ink bg-cornflower text-sm text-ink"
      }
    >
      AC
    </span>
  );
}

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>("a, button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // Close the menu if the viewport grows past the phone/tablet layout.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mql.matches && setOpen(false);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      {/* Desktop */}
      <nav
        aria-label="Main"
        className="mx-auto hidden max-w-[1200px] flex-wrap items-center justify-between gap-4 px-10 pt-6 lg:flex"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-[22px] font-extrabold tracking-[-0.03em] no-underline"
        >
          <Mark />
          Angus Coulson
        </a>
        <div className="flex flex-wrap items-center gap-2 rounded-full border-[2.5px] border-ink bg-white p-1.5 text-sm font-semibold">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2.5 no-underline transition-colors duration-200 ease-out-expo hover:bg-cream"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/cv.pdf"
            download="Angus-Coulson-CV.pdf"
            className="rounded-full border-2 border-ink bg-white px-[18px] py-2.5 no-underline transition-colors duration-200 ease-out-expo hover:bg-sun"
          >
            Download CV
          </a>
        </div>
      </nav>

      {/* Phone & tablet */}
      <nav
        aria-label="Main"
        className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b-2 border-ink bg-cream px-5 py-2.5 lg:hidden"
        style={{ paddingTop: "max(10px, env(safe-area-inset-top))" }}
      >
        <a
          href="#top"
          className="flex min-h-11 items-center gap-2.5 font-display text-lg font-extrabold tracking-[-0.02em] no-underline"
        >
          <Mark size="sm" />
          Angus Coulson
        </a>
        <button
          ref={menuButtonRef}
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
          className="press flex size-12 items-center justify-center rounded-[14px] border-2 border-ink bg-white [--pop:3px]"
        >
          <Menu size={22} strokeWidth={2.5} aria-hidden="true" />
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="on-royal fixed inset-0 z-50 flex flex-col bg-royal text-white lg:hidden"
          style={{ paddingTop: "env(safe-area-inset-top)" }}
        >
          <div className="flex items-center justify-between gap-3 border-b-2 border-ink px-5 py-2.5">
            <a
              href="#top"
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center gap-2.5 font-display text-lg font-extrabold tracking-[-0.02em] text-white no-underline"
            >
              <Mark size="sm" />
              Angus Coulson
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="press flex size-12 items-center justify-center rounded-[14px] border-2 border-ink bg-white text-ink [--pop:3px]"
            >
              <X size={22} strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
          <ul className="flex flex-1 flex-col justify-center gap-2 overflow-y-auto px-5 py-8">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 font-display text-[44px] leading-[1.05] font-extrabold tracking-[-0.04em] text-white no-underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-5 pb-[max(32px,env(safe-area-inset-bottom))]">
            <a
              href="/cv.pdf"
              download="Angus-Coulson-CV.pdf"
              className="press flex items-center justify-center gap-2.5 rounded-full border-[2.5px] border-ink bg-sun p-4 text-base font-extrabold text-ink no-underline"
            >
              Download CV
              <Download size={18} strokeWidth={2.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
