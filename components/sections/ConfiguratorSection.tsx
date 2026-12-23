"use client";

import { useTranslations } from "next-intl";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import { clsx } from "clsx";
import {
  useConfiguratorStore,
  WOOD_FINISHES,
  FABRIC_OPTIONS,
  type WoodFinishId,
  type FabricId,
} from "@/lib/store";
import { useAR } from "@/lib/hooks/useAR";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionNumber } from "@/components/ui/VerticalText";

gsap.registerPlugin(ScrollTrigger);

const StoryCanvas = dynamic(
  () => import("@/components/canvas/StoryCanvas").then((m) => m.StoryCanvas),
  { ssr: false }
);

// ─── Swatch selector ─────────────────────────────────────────────────────────
function Swatch<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly { id: T; label: string; hex: string }[];
  value: T;
  onChange: (id: T) => void;
  label: string;
}) {
  return (
    <div className="space-y-3">
      <p className="font-sans text-caption tracking-[0.2em] text-ash uppercase">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onChange(opt.id)}
            title={opt.label}
            aria-label={opt.label}
            aria-pressed={value === opt.id}
            className={clsx(
              "h-8 w-8 rounded-full transition-all duration-300",
              "ring-offset-2 ring-offset-linen-pure",
              value === opt.id ? "ring-2 ring-gold scale-110" : "ring-1 ring-ink/10 hover:scale-105"
            )}
            style={{ backgroundColor: opt.hex }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Dimension slider ─────────────────────────────────────────────────────────
function DimensionSlider({
  label,
  value,
  min,
  max,
  unit = "cm",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-baseline">
        <span className="font-sans text-caption tracking-[0.15em] text-ash uppercase">{label}</span>
        <span className="font-serif text-body-lg text-ink">{value}{unit}</span>
      </div>
      <div className="relative h-px bg-ink/10">
        <div
          className="absolute left-0 top-0 h-px bg-gold transition-all duration-200"
          style={{ width: `${pct}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer h-6 -top-2.5"
          aria-label={`${label}: ${value}${unit}`}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-gold border-2 border-linen-pure shadow-gold transition-all duration-200"
          style={{ left: `calc(${pct}% - 6px)` }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

// ─── Configurator Section ─────────────────────────────────────────────────────
// Real-time 3D configurator — wood finish, fabric, dimensions.
// WebAR button — sends GLTF model to device AR viewer.

export function ConfiguratorSection() {
  const t = useTranslations("configurator");
  const sectionRef = useRef<HTMLElement>(null);
  const { woodFinish, fabric, width, depth, height, setWoodFinish, setFabric, setDimension, reset } =
    useConfiguratorStore();
  const { launch: launchAR, isSupported: arSupported, status: arStatus } = useAR();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".config-panel", {
        x: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleAR = () => {
    // In production, swap this for a generated configurator-specific GLB URL
    launchAR(`/models/sofa-configured.glb`);
  };

  return (
    <section
      ref={sectionRef}
      id="configurator"
      className="relative min-h-screen bg-linen-pure py-32 overflow-hidden"
      aria-labelledby="config-heading"
    >
      {/* Latticework background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-luoi-go-light opacity-30 pointer-events-none"
      />

      <div className="relative z-content px-6 md:px-16 lg:px-24">

        {/* Header */}
        <div className="flex items-start gap-6 mb-16">
          <SectionNumber n={4} />
          <div>
            <p className="font-sans text-caption tracking-[0.3em] text-jade uppercase mb-3">
              {t("eyebrow")}
            </p>
            <h2
              id="config-heading"
              className="font-serif text-display-xl text-ink leading-tight"
            >
              {t("headline")}
            </h2>
            <p className="font-sans text-body-lg text-ash mt-4 max-w-lg">{t("subheadline")}</p>
          </div>
        </div>

        {/* Main layout: Canvas + Controls */}
        <div className="grid lg:grid-cols-feature-rev gap-8 lg:gap-16 items-start">

          {/* ── 3D Canvas ──────────────────────────────────────── */}
          <div className="relative aspect-square lg:aspect-[4/3] bg-ash-50 rounded-sm overflow-hidden">
            <StoryCanvas interactive className="h-full w-full" />
            {/* AR badge */}
            {arSupported && (
              <div className="absolute top-4 right-4">
                <span className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-jade border border-jade/30 px-3 py-1.5 bg-linen-pure/80 backdrop-blur-xs">
                  AR Ready
                </span>
              </div>
            )}
          </div>

          {/* ── Configuration Panel ────────────────────────────── */}
          <div className="config-panel space-y-10">

            <Swatch
              options={WOOD_FINISHES}
              value={woodFinish}
              onChange={setWoodFinish}
              label={t("woodFinish")}
            />

            <Swatch
              options={FABRIC_OPTIONS}
              value={fabric}
              onChange={setFabric}
              label={t("fabric")}
            />

            <div className="space-y-6 pt-2">
              <p className="font-sans text-caption tracking-[0.2em] text-ash uppercase">
                {t("dimensions")}
              </p>
              <DimensionSlider label="Width" value={width} min={160} max={320} onChange={(v) => setDimension("width", v)} />
              <DimensionSlider label="Depth" value={depth} min={70} max={120} onChange={(v) => setDimension("depth", v)} />
              <DimensionSlider label="Height" value={height} min={65} max={90} onChange={(v) => setDimension("height", v)} />
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 pt-4 border-t border-ink/8">
              {arSupported && (
                <MagneticButton
                  variant="primary"
                  onClick={handleAR}
                  disabled={arStatus === "checking"}
                  className="w-full justify-center"
                >
                  <span aria-hidden="true">◉</span>
                  {arStatus === "checking" ? "Launching AR..." : t("viewInAR")}
                </MagneticButton>
              )}
              <div className="flex gap-3">
                <MagneticButton variant="ghost" className="flex-1 justify-center text-xs">
                  {t("saveConfig")}
                </MagneticButton>
                <button
                  onClick={reset}
                  className="font-sans text-caption tracking-[0.15em] uppercase text-ash/60 hover:text-ash transition-colors px-4"
                >
                  {t("resetConfig")}
                </button>
              </div>
            </div>

            {!arSupported && (
              <p className="font-sans text-caption text-ash/50">{t("arUnsupported")}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
