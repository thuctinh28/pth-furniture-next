"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { clsx } from "clsx";
import { useScrollProgress } from "@/lib/hooks/useScrollProgress";
import { useUIStore } from "@/lib/store";
import { MagneticButton } from "@/components/ui/MagneticButton";

// In-page anchors — no /collections, /craftsmanship, /story or /contact
// pages exist yet (Phase 2+), so the nav scrolls to the matching section on
// this single-page layout instead of linking out to a 404.
const NAV_LINKS = [
  { key: "collections", href: "#new" },
  { key: "craftsmanship", href: "#craft" },
  { key: "story", href: "#story" },
  { key: "contact", href: "#contact" },
] as const;

// ─── Primary navigation ───────────────────────────────────────────────────────
// Principle: Kanso — no clutter. The header dissolves into the page on scroll,
// reappears when the user scrolls up (directional awareness).
// Omotenashi: subtle Chữ Nôm / Kanji script near the language switcher.

export function Header({ locale }: { locale: string }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const headerRef = useRef<HTMLElement>(null);
  const { isAtTop, direction } = useScrollProgress();
  const { menuOpen, setMenuOpen } = useUIStore();
  const [visible, setVisible] = useState(true);

  // Hide on scroll down, show on scroll up — directional header
  useEffect(() => {
    setVisible(isAtTop || direction === "up");
  }, [isAtTop, direction]);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    gsap.to(el, {
      y: visible ? 0 : -100,
      opacity: visible ? 1 : 0,
      duration: 0.5,
      ease: "power3.out",
    });
  }, [visible]);

  const switchLocale = () => {
    const next = locale === "en" ? "vi" : "en";
    const segments = pathname.split("/");
    segments[1] = next;
    router.push(segments.join("/"));
  };

  const isActive = (href: string) => pathname.includes(href);

  return (
    <>
      <header
        ref={headerRef}
        className={clsx(
          "fixed top-0 left-0 right-0 z-nav",
          "px-6 md:px-12 py-6",
          "flex items-center justify-between",
          "gpu-layer will-change-transform",
          // Glassmorphism: transparent → blur → subtle border
          !isAtTop && "backdrop-blur-md bg-linen-pure/80 border-b border-ink/5"
        )}
      >
        {/* ── Logo ─────────────────────────────────────────────────── */}
        <Link
          href={`/${locale}`}
          className="flex flex-col gap-0.5 group"
          aria-label="PTH Furniture — Home"
        >
          <span className="font-serif text-xl tracking-[0.12em] text-ink leading-none">
            PTH
          </span>
          <span className="font-sans text-[0.55rem] tracking-[0.3em] text-ash-light uppercase leading-none">
            Furniture
          </span>
          {/* Chữ Nôm decoration — Omotenashi (hospitality) */}
          <span
            aria-hidden="true"
            className="font-serif text-[0.5rem] text-gold/40 leading-none tracking-wider tategaki-upright inline-block mt-0.5"
          >
            家
          </span>
        </Link>

        {/* ── Desktop nav ──────────────────────────────────────────── */}
        <nav className="hidden lg:flex items-center gap-10" aria-label="Primary navigation">
          {NAV_LINKS.map(({ key, href }) => (
            <Link
              key={key}
              href={`/${locale}${href}`}
              className={clsx(
                "font-sans text-[0.7rem] tracking-[0.2em] uppercase",
                "relative pb-0.5 transition-colors duration-300",
                "hover:text-ink",
                isActive(href) ? "text-ink" : "text-ash"
              )}
            >
              {t(key)}
              {/* Underline indicator — gold accent */}
              {isActive(href) && (
                <span className="absolute bottom-0 left-0 right-0 h-px bg-gold" />
              )}
            </Link>
          ))}
        </nav>

        {/* ── Right controls ───────────────────────────────────────── */}
        <div className="flex items-center gap-6">
          {/* Language switcher with Kanji hint */}
          <button
            onClick={switchLocale}
            className="flex items-center gap-1.5 font-sans text-[0.7rem] tracking-[0.18em] uppercase text-ash hover:text-ink transition-colors duration-300"
            aria-label={t("language")}
          >
            <span aria-hidden="true" className="font-serif text-gold/50 text-xs">
              {locale === "en" ? "語" : "A"}
            </span>
            {t("language")}
          </button>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t("menuClose") : t("menuOpen")}
          >
            <span className={clsx("block h-px w-6 bg-ink transition-all duration-300", menuOpen && "rotate-45 translate-y-2.5")} />
            <span className={clsx("block h-px w-4 bg-ink transition-all duration-300", menuOpen && "opacity-0")} />
            <span className={clsx("block h-px w-6 bg-ink transition-all duration-300", menuOpen && "-rotate-45 -translate-y-2.5")} />
          </button>
        </div>
      </header>

      {/* ── Mobile menu ────────────────────────────────────────────── */}
      <div
        className={clsx(
          "fixed inset-0 z-modal bg-linen-pure flex flex-col justify-center px-12",
          "transition-all duration-800 ease-silk",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <nav className="flex flex-col gap-8" aria-label="Mobile navigation">
          {NAV_LINKS.map(({ key, href }, i) => (
            <Link
              key={key}
              href={`/${locale}${href}`}
              onClick={() => setMenuOpen(false)}
              className="font-serif text-display-md text-ink hover:text-jade transition-colors duration-300"
              style={{ transitionDelay: menuOpen ? `${i * 60}ms` : "0ms" }}
            >
              {t(key)}
            </Link>
          ))}
        </nav>
        <div className="mt-16 flex items-center gap-6">
          <button
            onClick={() => { switchLocale(); setMenuOpen(false); }}
            className="font-sans text-body-sm text-ash tracking-[0.15em] uppercase"
          >
            {t("language")}
          </button>
        </div>
      </div>
    </>
  );
}
