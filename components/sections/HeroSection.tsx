"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import dynamic from "next/dynamic";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { VerticalText } from "@/components/ui/VerticalText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Canvas is heavy — load only on client, no SSR
const StoryCanvas = dynamic(
  () => import("@/components/canvas/StoryCanvas").then((m) => m.StoryCanvas),
  { ssr: false }
);

// ─── Hero Section ─────────────────────────────────────────────────────────────
// Layout: Fukinsei (asymmetry) — text left-anchored, 3D canvas bleeds right
// The headline uses áo dài curve clip-path reveal on mount.
// Background: slow-motion craft video for emotional depth.

export function HeroSection() {
  const t = useTranslations("hero");
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered entrance — word by word reveal
      if (headlineRef.current) {
        const split = new SplitText(headlineRef.current, { type: "lines,words" });
        gsap.from(split.words, {
          y: 60,
          opacity: 0,
          duration: 1.2,
          stagger: 0.06,
          ease: "power3.out",
          delay: 0.3,
        });
      }

      gsap.from(eyebrowRef.current, {
        y: 16,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        delay: 0.1,
      });

      gsap.from(subRef.current, {
        y: 24,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        delay: 0.7,
      });

      gsap.from(ctaRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        delay: 1.0,
      });

      // Parallax — headline scrolls up at 0.4x speed (Ma — spacious depth)
      gsap.to(headlineRef.current, {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-linen-pure"
      aria-label="Hero"
    >
      {/* ── Background craft video ──────────────────────────────── */}
      {/* Full-screen slow-motion artisan video — emotional connection */}
      <div className="absolute inset-0 z-canvas">
        <video
          ref={videoRef}
          className="h-full w-full object-cover opacity-[0.07]"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          // Replace with actual craft video in /public/videos/
          poster="/images/craft-poster.jpg"
        >
          <source src="/videos/craft-hero.mp4" type="video/mp4" />
          <source src="/videos/craft-hero.webm" type="video/webm" />
        </video>
        {/* Grain overlay */}
        <div className="absolute inset-0 bg-grain-overlay animate-grain opacity-50" aria-hidden="true" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-linen-pure to-transparent" aria-hidden="true" />
      </div>

      {/* ── 3D Canvas — bleeds right (Fukinsei asymmetry) ──────── */}
      <div className="absolute right-0 top-0 h-full w-full md:w-3/5 z-canvas opacity-90">
        <StoryCanvas className="h-full w-full" />
      </div>

      {/* ── Content ─────────────────────────────────────────────── */}
      <div className="relative z-content h-full min-h-screen flex flex-col justify-center">
        <div className="px-6 md:px-16 lg:px-24 pt-32 pb-24 max-w-3xl">

          {/* Eyebrow — establishment detail */}
          <p
            ref={eyebrowRef}
            className="font-sans text-caption tracking-[0.3em] text-ash uppercase mb-8 opacity-0"
          >
            {t("eyebrow")}
          </p>

          {/* Headline — Cormorant serif, display scale */}
          <div ref={headlineRef} className="overflow-hidden">
            <h1 className="font-serif text-display-2xl text-ink leading-[0.88] tracking-[-0.02em]">
              <span className="block">{t("headline1")}</span>
              {/* "as Living" — offset right (Fukinsei) */}
              <span className="block pl-[8vw] md:pl-[6vw] text-stroke-thin text-ink">
                {t("headline2")}
              </span>
              <span className="block">{t("headline3")}</span>
            </h1>
          </div>

          {/* Gold rule — brush stroke feel */}
          <div className="flex items-center gap-4 my-10">
            <div className="h-px w-12 bg-gold" />
            <span className="font-sans text-[0.6rem] tracking-[0.3em] text-gold uppercase">
              Đồng Nai · Việt Nam
            </span>
          </div>

          {/* Subheadline */}
          <p
            ref={subRef}
            className="font-sans text-body-lg text-ash max-w-md leading-relaxed opacity-0"
          >
            {t("subheadline")}
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-wrap gap-4 mt-12 opacity-0">
            <MagneticButton variant="primary" href="#collections">
              <span>{t("cta")}</span>
              <span aria-hidden="true" className="text-gold">→</span>
            </MagneticButton>
            <MagneticButton variant="ghost" href="#craft">
              <span className="text-[0.7rem]">▶</span>
              <span>{t("ctaSecondary")}</span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* ── Vertical text marker — right edge (Tategaki) ────────── */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-content hidden lg:block">
        <VerticalText
          text={t("verticalText")}
          chars={t("charsDecoration")}
          side="right"
        />
      </div>

      {/* ── Scroll indicator ────────────────────────────────────── */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-content flex flex-col items-center gap-3">
        <span className="font-sans text-[0.6rem] tracking-[0.3em] text-ash uppercase">
          {t("scrollPrompt")}
        </span>
        <div className="h-12 w-px bg-gradient-to-b from-ash/50 to-transparent animate-ma-drift" />
      </div>

      {/* ── Latticework corner accent (lưới gỗ) ─────────────────── */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-48 h-48 bg-luoi-go-light opacity-20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-64 h-64 bg-luoi-go-light opacity-20 pointer-events-none"
      />
    </section>
  );
}
