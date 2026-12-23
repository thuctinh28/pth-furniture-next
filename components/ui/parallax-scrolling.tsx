"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ─── Layered parallax header (adapted from Osmo via 21st.dev) ─────────────────
// Differences from the original snippet:
//   • No Lenis instance here — SmoothScrollProvider already runs one globally
//     and syncs it with ScrollTrigger. A second instance would double-scroll.
//   • Cleanup is scoped with gsap.context, so other sections' ScrollTriggers
//     (Hero, Craft…) survive when this component unmounts.
//   • Osmo CSS classes replaced with Tailwind + PTH tokens (ink / linen / gold).
//   • Respects prefers-reduced-motion.
//
// Layer order, back to front:
//   1 scene      — full-bleed room photo
//   2 mid        — optional full-frame transparent layer (light haze, props…)
//   3 title      — headline, in front of the product (z-20, see below)
//   4 product    — phones: transparent cut-out placed on the floor line by CSS
//   5 product    — desktop: cut-out on the same pixel grid as the desktop scene
//
// The room and the product move by the same number of pixels, so the product
// never slides off the floor; only the title drifts at its own rate.

gsap.registerPlugin(ScrollTrigger);

export type ParallaxImage = {
  src: string;
  alt?: string;
};

type ParallaxComponentProps = {
  /** Empty room photo (phones, and desktop when `desktop` is not given). */
  scene: ParallaxImage;
  /** Product cut-out, positioned by CSS on the floor line of `scene`. */
  product: ParallaxImage;
  /**
   * Phone-only replacement for `scene`, on its own pixel grid (a portrait
   * 9:16 photo, not derived from `scene`). When given, phones (< md) render
   * this instead of `scene`, sized/positioned independently — `product`
   * (the same cut-out desktop uses) is placed on top of it by eye rather
   * than sharing one frame, since the two photos don't share a grid.
   * Desktop is untouched either way: it always renders `scene` + `product`
   * through the exact same classes as when this prop is omitted.
   */
  mobileScene?: ParallaxImage;
  /**
   * Desktop (md+) pair on one pixel grid: `scene` is a finished photo that
   * already shows the product in the room; `product` is that same product cut
   * out of it, same size, transparent elsewhere. Both are cropped by
   * object-cover identically, so the cut-out covers the product exactly and
   * the title can pass between them.
   */
  desktop?: {
    scene: ParallaxImage;
    product: ParallaxImage;
    /** Tailwind top offset for both desktop layers; default "top-[-34%]". */
    topClassName?: string;
  };
  /**
   * Phone (< md) pair on one pixel grid, like `desktop`, for a 4:3 photo.
   * The photo is sized by width (230vw, centred) instead of object-cover, so
   * a product in the middle half of the frame stays whole on a narrow screen.
   * `wall` / `floor` fill the frame above / below the photo, whose top and
   * bottom edges fade into them. Replaces `scene` + `product` on phones.
   */
  phone?: { scene: ParallaxImage; product: ParallaxImage; wall: string; floor: string };
  mid?: ParallaxImage;
  /** Extra classes for the phone scene photo, e.g. a colour grade. */
  sceneClassName?: string;
  title?: string;
  /** Replaces the title's default size + colour classes. */
  titleClassName?: string;
  eyebrow?: string;
  /** Content rendered in the section after the header. */
  children?: ReactNode;
};

// How far the room drifts over the header's scroll distance (share of its height).
const SCENE_SHIFT = 0.7;
const MID_SHIFT_PERCENT = 55;
const TITLE_SHIFT_PERCENT = 25;
const PRODUCT_SCALE = 1.06;
// Full-frame layers are 117.5% of the 120svh trigger box tall (= 141svh).
const FRAME_HEIGHT = 1.175;

// Sized in svh, not %, because the stage they sit in spans the header AND the
// content section, so the photo keeps showing behind the see-through card.
const frameBase =
  "pointer-events-none absolute left-0 h-[141svh] w-full max-w-none object-cover will-change-transform";
// top offsets keep each scene's floor line above the fold at load
const phoneFrame = `${frameBase} top-[-34.8svh]`;
const desktopTopDefault = "top-[-40.8svh]";
// Scene + product are both anchored with an explicit `top` + `height` — never
// `inset-0` combined with `top-auto`/`margin:auto`, which resolves against
// the *whole* stage (header + content, ~200svh) and pushes both images
// below the fold. `top` here is always relative to the stage's own top edge,
// so at scrollY 0 both layers sit inside the first 100svh no matter how tall
// the stage is overall.
//
// This is the exact crop/zoom from the approved build: phones show the full
// photo at its natural width (both lam-gỗ screens stay in frame, same box as
// the altar so the two line up); desktop covers the first screen edge-to-edge
// with object-cover. Do NOT grow these heights to "fix" gaps — object-cover's
// zoom is driven by the box height, so a taller box zooms in more and pushes
// the altar's legs/the floor below the fold. Gaps are handled separately by
// the static blurred backdrop below, not by resizing these.
const sceneFrame =
  "pointer-events-none absolute inset-x-0 top-[30svh] h-auto w-full object-contain object-bottom will-change-transform md:top-0 md:h-[100svh] md:object-cover";
// The altar is never cropped (object-contain) and sits in a shorter, lower
// box than the room so the title always has clear wall above it. Scaled per
// breakpoint since the title's own height (clamp()-based font) differs a lot
// between a narrow phone and a wide desktop.
const productFrame =
  "pointer-events-none absolute inset-x-0 top-[30svh] h-auto w-full object-contain object-bottom will-change-transform md:top-[22svh] md:h-[78svh]";
// When `mobileScene` is given, phones and desktop render through two
// completely separate <img> pairs (one hidden on each side) instead of one
// shared responsive class string — see the `md:hidden` / `hidden md:block`
// split below. These two constants are the desktop half of that split,
// copied verbatim from the effective (md:-resolved) classes above, so
// desktop is pixel-identical whether or not `mobileScene` is passed.
const desktopSceneOnly =
  "pointer-events-none absolute inset-x-0 top-0 h-[100svh] w-full object-cover object-bottom will-change-transform";
const desktopProductOnly =
  "pointer-events-none absolute inset-x-0 top-[22svh] h-[78svh] w-full object-contain object-bottom will-change-transform";
// Phone half of the split: the 9:16 photo covers the screen edge-to-edge
// (it's already close to a phone's own aspect ratio, so object-cover only
// trims a little off each side — both lam-gỗ screens stay in frame). The
// altar isn't on the same pixel grid as this photo, so it's placed by eye:
// centred, width fixed as a multiple of the viewport so it reads as roughly
// the same size as on desktop, sitting just inside the gap between the two
// screens; the top offset was measured against this specific photo's floor
// line (see git history for the pixel-sampling that produced it) so the
// altar's legs land right on the baseboard, not floating or sunk into it.
const mobileSceneFrame =
  "pointer-events-none absolute inset-0 h-[100svh] w-full object-cover object-center will-change-transform";
const mobileProductFrame =
  "pointer-events-none absolute left-1/2 top-[22svh] h-auto w-[201vw] max-w-none -translate-x-1/2 object-contain will-change-transform";
// Phone pair: 4:3 photo at 230% of the frame width, centred.
const phonePhoto =
  "absolute left-[-65%] top-[33%] h-auto w-[230%] max-w-none";
const phoneEdgeFade =
  "linear-gradient(to bottom, transparent 0%, #000 7%, #000 96%, transparent 100%)";

export function ParallaxComponent({
  scene,
  product,
  mobileScene,
  desktop,
  phone,
  mid,
  sceneClassName = "",
  title = "Parallax",
  titleClassName = "text-[clamp(4rem,14vw,14rem)] font-light text-ink/85",
  eyebrow,
  children,
}: ParallaxComponentProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const trigger = root.querySelector<HTMLElement>("[data-parallax-layers]");
      if (!trigger) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger,
          start: "0% 0%",
          end: "100% 0%",
          scrub: 0,
          invalidateOnRefresh: true,
        },
      });

      const all = (n: string) =>
        Array.from(root.querySelectorAll<HTMLElement>(`[data-parallax-layer="${n}"]`));
      // Same pixel shift for every room-bound layer, from the box height so
      // hidden (display:none) variants get the same value. Recomputed on resize.
      const roomShift = () => trigger.offsetHeight * FRAME_HEIGHT * SCENE_SHIFT;

      const rooms = [...all("1"), ...all("5")];
      if (rooms.length) tl.to(rooms, { y: roomShift, ease: "none" }, 0);
      const mids = all("2");
      if (mids.length) tl.to(mids, { yPercent: MID_SHIFT_PERCENT, ease: "none" }, 0);
      const titles = all("3");
      if (titles.length) tl.to(titles, { yPercent: TITLE_SHIFT_PERCENT, ease: "none" }, 0);
      const cutouts = all("4");
      if (cutouts.length) {
        tl.to(
          cutouts,
          { y: roomShift, scale: PRODUCT_SCALE, transformOrigin: "50% 100%", ease: "none" },
          0,
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const phoneOnly = desktop ? "md:hidden" : "";
  const desktopFrame = `${frameBase} ${desktop?.topClassName ?? desktopTopDefault}`;

  // Warm cream backdrop on phones — the room photo doesn't fill the narrow
  // frame edge-to-edge, so whatever shows past it must not be black.
  // Desktop's object-cover scene already fills the screen, so bg-ink there
  // is covered and never actually visible.
  return (
    <div ref={rootRef} className="relative w-full overflow-hidden bg-[#f5efe4] text-linen md:bg-ink">
      {/* Stage: spans header + content so the scene shows through the card.
          `isolate` keeps the layers' z-index (title 20, fade 30) inside the
          stage, below the z-10 content section that follows it. */}
      <div className="absolute inset-0 isolate overflow-hidden">
        {/* Scroll trigger box: the header's 120svh, drives every layer */}
        <div data-parallax-layers aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[120svh]" />
        {/* Static blurred backdrop — never tagged as a parallax layer, so it
            never moves. It sits behind the sharp scene/altar for two reasons:
            on phones, the sharp photo is shown at its natural (unscaled)
            width so both lam-gỗ screens and the altar keep their real
            proportions — that leaves room above/below it, which this fills
            with the same photo instead of flat cream. On desktop, the sharp
            scene drifts down during the hero's scroll and runs out of image
            a bit over 20svh before the drift finishes (its crop/zoom at rest
            must match the approved build exactly, so it can't just be made
            taller — see sceneFrame above); this backdrop is tall enough to
            cover that entire gap, so bg-ink is never revealed underneath. */}
        {!phone && mobileScene && (
          <img
            src={mobileScene.src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute inset-x-0 top-0 h-[220svh] w-full scale-125 object-cover object-top blur-3xl will-change-transform md:hidden"
          />
        )}
        {!phone && (
          <img
            src={scene.src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className={`pointer-events-none absolute inset-x-0 top-0 h-[220svh] w-full scale-125 object-cover object-top blur-3xl will-change-transform ${mobileScene ? "hidden md:block" : ""}`}
          />
        )}
        <div className="absolute inset-0">
            {phone ? (
              <div
                data-parallax-layer="1"
                className={`${phoneFrame} ${phoneOnly}`}
                style={{
                  background: `linear-gradient(to bottom, ${phone.wall} 50%, ${phone.floor} 50%)`,
                }}
              >
                <img
                  src={phone.scene.src}
                  alt={phone.scene.alt ?? ""}
                  loading="eager"
                  fetchPriority="high"
                  className={phonePhoto}
                  style={{ maskImage: phoneEdgeFade, WebkitMaskImage: phoneEdgeFade }}
                />
              </div>
            ) : mobileScene ? (
              <>
                <img
                  src={mobileScene.src}
                  alt={mobileScene.alt ?? ""}
                  loading="eager"
                  fetchPriority="high"
                  data-parallax-layer="1"
                  className={`${mobileSceneFrame} md:hidden`}
                />
                <img
                  src={scene.src}
                  alt={scene.alt ?? ""}
                  loading="eager"
                  fetchPriority="high"
                  data-parallax-layer="1"
                  className={`${desktopSceneOnly} ${sceneClassName} hidden md:block`}
                />
              </>
            ) : (
              <img
                src={scene.src}
                alt={scene.alt ?? ""}
                loading="eager"
                fetchPriority="high"
                data-parallax-layer="1"
                className={`${sceneFrame} ${sceneClassName} ${phoneOnly}`}
              />
            )}
            {desktop && (
              <img
                src={desktop.scene.src}
                alt={desktop.scene.alt ?? ""}
                loading="eager"
                fetchPriority="high"
                data-parallax-layer="1"
                className={`${desktopFrame} hidden md:block`}
              />
            )}
            {mid && (
              <img
                src={mid.src}
                alt={mid.alt ?? ""}
                loading="eager"
                data-parallax-layer="2"
                className={phoneFrame}
              />
            )}
            <div
              data-parallax-layer="3"
              className={`absolute left-0 top-0 z-20 flex h-[100svh] w-full flex-col items-center justify-start px-6 will-change-transform ${
                // phone pair: sit the title on the altar's top rail
                phone ? "pt-[31svh] md:pt-[9svh]" : "pt-[9svh]"
              }`}
            >
              {eyebrow && (
                <p className="mb-4 font-sans text-caption uppercase tracking-[0.3em] text-ink/60">
                  {eyebrow}
                </p>
              )}
              <h2 className={`text-center font-serif leading-none ${titleClassName}`}>
                {title}
              </h2>
            </div>
            {desktop && (
              <img
                src={desktop.product.src}
                alt={desktop.product.alt ?? ""}
                loading="eager"
                data-parallax-layer="5"
                className={`${desktopFrame} hidden md:block`}
              />
            )}
            {phone ? (
              <div data-parallax-layer="5" className={`${phoneFrame} ${phoneOnly}`}>
                <img
                  src={phone.product.src}
                  alt={phone.product.alt ?? ""}
                  loading="eager"
                  className={phonePhoto}
                />
              </div>
            ) : mobileScene ? (
              <>
                <img
                  src={product.src}
                  alt={product.alt ?? ""}
                  loading="eager"
                  data-parallax-layer="4"
                  className={`${mobileProductFrame} drop-shadow-[0_24px_30px_rgba(40,20,10,0.45)] md:hidden`}
                />
                <img
                  src={product.src}
                  alt={product.alt ?? ""}
                  loading="eager"
                  data-parallax-layer="4"
                  className={`${desktopProductOnly} drop-shadow-[0_24px_30px_rgba(40,20,10,0.45)] hidden md:block`}
                />
              </>
            ) : (
              /* Same box as the scene (layer 1) on phones — full width, same
                 natural size, so the two line up. On desktop it gets its own
                 shorter, lower box (see productFrame) so it never crops and
                 always leaves clear wall above it for the title. */
              <img
                src={product.src}
                alt={product.alt ?? ""}
                loading="eager"
                data-parallax-layer="4"
                className={`${productFrame} drop-shadow-[0_24px_30px_rgba(40,20,10,0.45)] ${phoneOnly}`}
              />
            )}
        </div>
        {/* No content: fade the scene out at the bottom */}
        {!children && (
          <div className="absolute bottom-0 left-0 z-30 h-[20svh] w-full bg-gradient-to-b from-transparent to-ink" />
        )}
      </div>

      {/* Header spacer: the scene above is absolutely positioned */}
      <section className="relative min-h-[100svh]" />

      {children && (
        <section
          className="relative z-10 flex min-h-[100svh] items-center justify-center px-6 py-ma-md md:px-16"
          // See-through card: clear at the top, darkens down so text stays
          // readable while the altar keeps showing behind it.
          style={{
            background:
              "linear-gradient(to bottom, rgba(18,12,8,0) 0%, rgba(18,12,8,0.55) 22%, rgba(18,12,8,0.72) 60%, rgba(0,0,0,1) 100%)",
          }}
        >
          {children}
        </section>
      )}
    </div>
  );
}
