"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Pinned horizontal product rail: while the section is pinned, scrolling down
// slides the cards sideways; after the last card, the page scrolls on as
// normal. Works with the site's global Lenis (it already syncs ScrollTrigger).
// Reduced motion: no pin, the rail is a plain swipeable row.

gsap.registerPlugin(ScrollTrigger);

export type RailProduct = {
  src: string;
  name: string;
  vi?: string;
  /** Inquiry-based pricing: a short line instead of a dollar figure. */
  note?: string;
  href?: string;
};

type ProductRailProps = {
  id?: string;
  title: string;
  subtitle?: string;
  allHref?: string;
  products: RailProduct[];
};

export function ProductRail({ id, title, subtitle, allHref = "#", products }: ProductRailProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // How far the track must travel so its last card ends at the right edge.
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="flex min-h-[100svh] flex-col justify-center overflow-hidden bg-linen-80 py-16"
    >
      <div className="flex items-end justify-between px-4 md:px-10">
        <div>
          <h2 className="font-serif text-4xl font-light md:text-5xl">{title}</h2>
          {subtitle && <p className="mt-1 font-vietnamese text-base text-ash">{subtitle}</p>}
        </div>
        <a href={allHref} className="font-sans text-base underline underline-offset-4">
          Shop all
        </a>
      </div>

      <div className="mt-10 motion-reduce:overflow-x-auto">
        <div ref={trackRef} className="flex w-max gap-4 px-4 will-change-transform md:gap-6 md:px-10">
          {products.map((p) => (
            <a
              key={p.src}
              href={p.href ?? "#"}
              className="group w-[72vw] shrink-0 sm:w-[44vw] md:w-[24vw] lg:w-[22vw]"
            >
              <div className="aspect-square overflow-hidden bg-[#EEEAE5]">
                <img
                  src={p.src}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-4 font-sans text-base font-medium">{p.name}</p>
              {p.vi && <p className="font-vietnamese text-sm text-ash">{p.vi}</p>}
              {p.note && <p className="mt-1 font-sans text-base">{p.note}</p>}
            </a>
          ))}
        </div>
      </div>

      {/* Progress of the sideways travel */}
      <div className="mx-4 mt-10 h-px bg-ink/10 md:mx-10 motion-reduce:hidden">
        <div ref={barRef} className="h-px origin-left scale-x-0 bg-ink/60" />
      </div>
    </section>
  );
}
