"use client";
import Image from "next/image";

import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Before / after reveal: an empty wall ("before") and the same wall with the
// altar ("after"), pixel-aligned. A vertical bar starts at the left edge (empty
// wall); everything left of the bar shows the altar.
//   • Scroll drives the bar left → right as the panel comes into view, so every
//     visitor sees the altar without touching anything.
//   • The handle can be dragged (mouse / touch) or moved with ← → Home End.
//     Once the visitor takes over, scroll stops moving the bar.
//   • Only the round handle captures touch, so vertical page scroll on phones
//     is never blocked.
//   • Reduced motion: no scroll link, the bar starts fully across (altar shown).

gsap.registerPlugin(ScrollTrigger);

type Img = { src: string; alt: string };

type RevealSliderProps = {
  before: Img;
  after: Img;
  beforeLabel?: string;
  afterLabel?: string;
  /** object-position for both photos, e.g. "50% 60%". */
  focus?: string;
  className?: string;
};

export function RevealSlider({
  before,
  after,
  beforeLabel = "Your wall",
  afterLabel = "With your altar",
  focus = "50% 50%",
  className = "",
}: RevealSliderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const pos = useRef(0); // 0–100, share of the width showing the altar
  const userTook = useRef(false);
  const dragging = useRef(false);

  const apply = (p: number) => {
    const v = Math.min(100, Math.max(0, p));
    pos.current = v;
    rootRef.current?.style.setProperty("--p", `${v}%`);
    rootRef.current?.style.setProperty("--pn", String(v));
    handleRef.current?.setAttribute("aria-valuenow", String(Math.round(v)));
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply(100);
      return;
    }
    apply(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: "top 75%",
        end: "bottom 70%",
        scrub: 0.5,
        onUpdate: (self) => {
          if (!userTook.current) apply(self.progress * 100);
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const fromPointer = (e: PointerEvent) => {
    const r = rootRef.current?.getBoundingClientRect();
    if (r) apply(((e.clientX - r.left) / r.width) * 100);
  };

  const onDown = (e: PointerEvent<HTMLButtonElement>) => {
    userTook.current = true;
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    fromPointer(e);
  };
  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (dragging.current) fromPointer(e);
  };
  const onUp = () => {
    dragging.current = false;
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = e.shiftKey ? 20 : 5;
    const next: Record<string, number> = {
      ArrowRight: pos.current + step,
      ArrowUp: pos.current + step,
      ArrowLeft: pos.current - step,
      ArrowDown: pos.current - step,
      Home: 0,
      End: 100,
    };
    if (e.key in next) {
      e.preventDefault();
      userTook.current = true;
      apply(next[e.key]);
    }
  };

  const photo = "pointer-events-none absolute inset-0 h-full w-full select-none object-cover";

  return (
    <div
      ref={rootRef}
      className={`relative overflow-hidden ${className}`}
      style={{ ["--p" as string]: "0%", ["--pn" as string]: "0" }}
    >
      <Image fill unoptimized src={before.src} alt={before.alt} loading="lazy" draggable={false} className={photo} style={{ objectPosition: focus }} />
      <Image fill unoptimized
        src={after.src}
        alt={after.alt}
        loading="lazy"
        draggable={false}
        className={photo}
        style={{ objectPosition: focus, clipPath: "inset(0 calc(100% - var(--p)) 0 0)" }}
      />

      {/* Labels: altar side on the left of the bar, empty wall on the right */}
      <span
        className="pointer-events-none absolute bottom-5 left-5 bg-ink/55 px-3 py-1.5 font-sans text-xs uppercase tracking-[0.18em] text-linen backdrop-blur-sm transition-opacity duration-300"
        style={{ opacity: "clamp(0, calc((var(--pn) - 18) / 10), 1)" as unknown as number }}
      >
        {afterLabel}
      </span>
      <span
        className="pointer-events-none absolute bottom-5 right-5 bg-ink/55 px-3 py-1.5 font-sans text-xs uppercase tracking-[0.18em] text-linen backdrop-blur-sm transition-opacity duration-300"
        style={{ opacity: "clamp(0, calc((82 - var(--pn)) / 10), 1)" as unknown as number }}
      >
        {beforeLabel}
      </span>

      {/* Bar + handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-linen/90 shadow-[0_0_12px_rgba(0,0,0,0.35)]"
        style={{ left: "var(--p)" }}
      />
      <button
        ref={handleRef}
        type="button"
        role="slider"
        aria-label={`${beforeLabel} ↔ ${afterLabel}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
        className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none items-center justify-center rounded-full border border-linen/80 bg-ink/45 text-linen backdrop-blur-sm transition-colors hover:bg-gold hover:text-ink"
        style={{ left: "clamp(24px, var(--p), calc(100% - 24px))" }}
      >
        <svg width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden>
          <path d="M6 1 1 6l5 5M14 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
