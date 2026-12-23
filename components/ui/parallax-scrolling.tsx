"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Actions, type Language } from "@/components/layout/Shared";

export function ParallaxComponent({ locale }: Language) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = root.current!;
    const motion = matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => {
      const distance =
        section.offsetHeight - section.firstElementChild!.clientHeight;
      const progress =
        motion.matches && distance > 0
          ? Math.min(
              1,
              Math.max(
                0,
                (section.offsetTop - section.getBoundingClientRect().top) /
                  distance,
              ),
            )
          : 0;
      section.style.setProperty("--progress", String(progress));
      section.classList.toggle("scrolled", progress >= 1 / 3);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
    };
  }, []);
  const vi = locale === "vi";
  return (
    <section ref={root} className="hero">
      <div className="stage">
        {/* .inscription sits above both images via z-index in globals.css, not DOM
            order — the altar cutout must stay last in the DOM for its alt text
            to read naturally, so don't rely on reordering to keep it on top. */}
        <div className="room">
          <Image
            fill
            priority
            unoptimized
            src="/images/parallax/room-empty-v3.webp"
            alt=""
          />
          <div className="inscription" aria-hidden="true">
            <span>PTH HERITAGE ·</span> Cội Nguồn
          </div>
          <Image
            fill
            priority
            unoptimized
            src="/images/parallax/altar-cutout-v3.webp"
            alt={
              vi
                ? "Bàn thờ gỗ hương và bộ đồ thờ bằng đồng"
                : "Rosewood altar with a brass worship set"
            }
          />
        </div>
        <div className="intro">
          <p className="kicker">PTH Furniture · Australia</p>
          <h1>{vi ? "Cội Nguồn · Đồ Thờ Thủ Công" : "Where Heritage Lives"}</h1>
          <p className="md:hidden my-5">
            {vi
              ? "Một góc lặng trong nhà để mỗi ngày ta nhớ về ông bà."
              : "A quiet place at home to remember those who came before us."}
          </p>
          <Actions locale={locale} />
        </div>
      </div>
    </section>
  );
}
