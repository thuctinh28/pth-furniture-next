import { ParallaxComponent } from "@/components/ui/parallax-scrolling";
import { RevealSlider } from "@/components/ui/reveal-slider";
import { ProductRail } from "@/components/ui/product-rail";

const ALTAR_ALT = "Carved rosewood altar table with brass worship set";
const IMG = "/images/preview";

// Inquiry-based, no prices: every card asks for a quote instead (see #contact).
const products = [
  { src: "p1", name: "Rosewood Altar Table, Brass Set", vi: "Bàn thờ gỗ hương" },
  { src: "p3", name: "Small Shrine with Brass Set", vi: "Am thờ kèm bộ đồng" },
  { src: "p4", name: "Hand-carved Shrine, Laughing Buddha", vi: "Am thờ Di Lặc" },
  { src: "p5", name: "Altar Desk & Side Shrine", vi: "Bàn thờ và am thờ" },
  { src: "p7", name: "Golden Teak Shrine", vi: "Am thờ gỗ gõ" },
  { src: "p8", name: "Galloping Horse Sculpture", vi: "Tượng ngựa phi" },
];

const categories = [
  // Studio shots on their own pink-white backdrop, extended upward to 3:5 so
  // the label sits on clean background (script: F:/ai-tools/pth-relight/studio_tiles.py)
  { src: "tile-altar", en: "Altar Tables", vi: "Bàn thờ" },
  { src: "tile-cabinet", en: "Altar Cabinets", vi: "Tủ thờ" },
  { src: "tile-statue", en: "Wooden Statues", vi: "Tượng gỗ" },
  { src: "tile-furniture", en: "Furniture", vi: "Nội thất gỗ" },
];

const promises = [
  { src: "s1", en: "Delivered Australia-wide", vi: "Giao hàng toàn nước Úc", cta: "Delivery details" },
  { src: "s2", en: "Made to your measurements", vi: "Đặt kích thước theo nhà bạn", cta: "Start a custom order" },
  { src: "s3", en: "Solid, hand-finished timber", vi: "Gỗ thật, hoàn thiện thủ công", cta: "Ask us" },
];

const journal = [
  { src: "j1", tag: "Placement", en: "Where to place an ancestral altar in an Australian home", vi: "Đặt bàn thờ ở đâu trong nhà tại Úc" },
  { src: "j2", tag: "Craft", en: "Rosewood, teak or jackfruit: choosing the timber", vi: "Gỗ hương, gõ hay mít: chọn gỗ nào" },
  { src: "j3", tag: "Tradition", en: "The meaning behind the dragon and the pearl", vi: "Ý nghĩa rồng chầu ngọc" },
];

function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`font-sans text-sm font-medium uppercase tracking-[0.22em] ${className}`}>
      {children}
    </p>
  );
}

export default function HomeContent() {
  return (
    <main className="bg-linen-80 text-ink-80">
      {/* 1 — Signature parallax hero (kept instead of a slideshow) */}
      <ParallaxComponent
        title="Cội Nguồn"
        // Solid antique gold + soft warm shadow so it lifts off the wall
        titleClassName="font-normal text-[#C2913F] whitespace-nowrap text-[clamp(3.5rem,17vw,16.5rem)] [text-shadow:0_2px_0_rgba(90,55,15,0.35),0_6px_24px_rgba(50,28,6,0.45)]"
        scene={{ src: "/images/parallax/room.webp" }}
        product={{ src: "/images/parallax/altar-relit.webp", alt: ALTAR_ALT }}
        phone={{
          scene: { src: "/images/parallax/room-nano.webp" },
          product: { src: "/images/parallax/altar-layer-nano.webp", alt: ALTAR_ALT },
          wall: "#837a6b",
          floor: "#60351b",
        }}
        desktop={{
          scene: { src: "/images/parallax/room-nano.webp" },
          product: { src: "/images/parallax/altar-layer-nano.webp", alt: ALTAR_ALT },
          topClassName: "top-[-37.2svh]",
        }}
      >
        <div className="mx-auto max-w-2xl space-y-8 text-center">
          <Eyebrow className="text-gold">Where Heritage Lives · Nơi cội nguồn ở lại</Eyebrow>
          <p className="font-serif text-display-md leading-tight text-linen">
            Hand-carved altars and timber furniture, shipped from Vietnamese workshops to
            Australian homes.
          </p>
          <a
            href="#new"
            className="inline-block border border-linen/60 px-8 py-4 font-sans text-sm uppercase tracking-[0.2em] text-linen transition-colors hover:bg-linen hover:text-ink"
          >
            Shop the collection
          </a>
        </div>
      </ParallaxComponent>

      {/* 2 — New arrivals: scrolling down slides the rail sideways, then continues */}
      <ProductRail
        id="new"
        title="New Arrivals"
        subtitle="Hàng mới về"
        allHref="#collections"
        products={products.map((p) => ({
          src: `${IMG}/${p.src}.webp`,
          name: p.name,
          vi: p.vi,
          note: "Ask for a quote · Liên hệ báo giá",
          href: "#contact",
        }))}
      />

      {/* 3 — Shop by category: four tall tiles */}
      <section id="collections" className="grid grid-cols-2 md:grid-cols-4">
        {categories.map((c) => (
          <a key={c.src} href="#new" className="group relative aspect-[3/5] overflow-hidden">
            <img
              src={`${IMG}/${c.src}.webp`}
              alt={c.en}
              loading="lazy"
              className="h-full w-full object-cover object-bottom transition-transform duration-700 group-hover:scale-[1.04]"
            />
            {/* Label sits on the wall, so the product and its floor stay clear */}
            <div className="absolute inset-x-0 top-0 p-5 text-ink-80 md:p-8">
              <Eyebrow className="text-[#7A5A2E]">Shop</Eyebrow>
              <p className="mt-1 font-serif text-2xl leading-tight md:text-4xl">{c.en}</p>
              <p className="font-vietnamese text-base text-ink-70/80">{c.vi}</p>
            </div>
          </a>
        ))}
      </section>

      {/* 4 — Tagline: Vietnamese proverb leads, English translation follows */}
      <section className="px-6 py-24 text-center md:py-32">
        <Eyebrow className="text-gold-dark">Bringing heritage home</Eyebrow>
        {/* globals.css :lang(vi) forces Be Vietnam Pro (sans) and beats .font-serif,
            so the serif is pinned inline; lang stays for correct pronunciation */}
        <h2
          lang="vi"
          className="mx-auto mt-6 max-w-4xl text-5xl font-normal italic leading-tight text-[#6B2A1A] [text-wrap:balance] md:text-7xl"
          style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
        >
          Uống nước nhớ nguồn.
        </h2>
        <div className="mx-auto mt-7 h-px w-12 bg-gold" />
        <p className="mx-auto mt-7 max-w-2xl font-serif text-2xl italic text-ink-70 md:text-3xl">
          When you drink the water, remember its source.
        </p>
        <p className="mx-auto mt-3 max-w-xl font-sans text-base text-ash md:text-lg">
          Altars carved to honour those before us, and to be handed to those after.
        </p>
      </section>

      {/* 5 — Workshop story: split, photo left (no overlay), copy right on linen.
          Photo is an AI illustration (source: OneDrive/PTH/workshop); swap for a
          real workshop photo when PTH has one. Later: 3-step strip (timber, carve, finish). */}
      <section id="craft" className="grid bg-linen-90 md:grid-cols-[3fr_2fr]">
        <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[80svh]">
          <img
            src={`${IMG}/workshop-hands.webp`}
            alt="A woodcarver's hands cutting a lotus-and-dragon relief into a rosewood altar panel"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[62%_50%]"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-16 md:px-14 md:py-24">
          <Eyebrow className="text-gold-dark">From the workshop</Eyebrow>
          <h2 className="mt-5 max-w-md font-serif text-5xl font-light leading-[1.05] text-ink-80 md:text-6xl">
            Carved in Vietnam, kept in Australia
          </h2>
          <div className="mt-7 h-px w-12 bg-gold" />
          <p className="mt-7 max-w-md font-sans text-lg text-ink-70">
            Every altar is cut, carved and lacquered by hand by Vietnamese artisans, then shipped to your door.
          </p>
          <a
            href="#story"
            className="mt-9 self-start border border-ink/60 px-8 py-4 font-sans text-sm uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-linen"
          >
            Read the story
          </a>
        </div>
      </section>

      {/* 6 — Consultation: dark rosewood split */}
      <section id="contact" className="grid md:grid-cols-2">
        <div className="flex flex-col justify-end bg-[#3A2317] px-6 py-16 text-linen md:px-16 md:py-24">
          <Eyebrow className="text-gold-light">Book an altar consultation</Eyebrow>
          <p className="mt-5 max-w-lg font-serif text-3xl leading-snug md:text-4xl">
            We help you choose the size, timber and placement for your altar, in person, by video or on Facebook Messenger.
          </p>
          <p className="mt-3 max-w-lg font-vietnamese text-base text-linen/75">
            Tư vấn kích thước, loại gỗ và vị trí đặt bàn thờ, miễn phí.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="tel:+61431091777" className="bg-gold px-7 py-4 font-sans text-sm font-medium uppercase tracking-[0.18em] text-ink hover:bg-gold-light">
              Call 0431 091 777
            </a>
            <a
              href="https://m.me/100092742324604"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-linen/50 px-7 py-4 font-sans text-sm uppercase tracking-[0.18em] hover:bg-linen hover:text-ink"
            >
              Message on Messenger
            </a>
          </div>
        </div>
        {/* Before/after reveal: scroll moves the bar left to right, visitor can drag it.
            Placeholder pair (old hero room + altar cut-out); replace with a
            pixel-aligned Nano pair: reveal-empty.webp / reveal-altar.webp */}
        <RevealSlider
          className="aspect-[4/5] md:aspect-auto md:min-h-[80svh]"
          before={{ src: `${IMG}/reveal-empty.webp`, alt: "An empty wall in a family home" }}
          after={{ src: `${IMG}/reveal-altar.webp`, alt: "The same wall with a carved rosewood altar in place" }}
          focus="50% 60%"
        />
      </section>

      {/* 7 — Three promises */}
      <section className="bg-linen-90 px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-3">
          {promises.map((s) => (
            <div key={s.src} className="text-center">
              <img src={`${IMG}/${s.src}.webp`} alt="" loading="lazy" className="mx-auto h-36 w-36 rounded-full object-cover" />
              <p className="mt-5 font-serif text-2xl">{s.en}</p>
              <p className="font-vietnamese text-base text-ash">{s.vi}</p>
              <a href="#contact" className="mt-3 inline-block font-sans text-base underline underline-offset-4">
                {s.cta} →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 8 — Journal: no blog yet, so these open the real PTH Facebook Page
          instead of a 404 — it's where this kind of post actually lives today. */}
      <section className="px-4 py-20 md:px-10 md:py-28">
        <div className="mx-auto flex max-w-[1440px] items-end justify-between">
          <div>
            <h2 className="font-serif text-4xl font-light md:text-5xl">The Journal</h2>
            <p className="mt-1 font-vietnamese text-base text-ash">Cẩm nang thờ cúng</p>
          </div>
          <a
            href="https://www.facebook.com/p/PTH-Furniture-AU-100092742324604/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-base underline underline-offset-4"
          >
            All articles
          </a>
        </div>
        <div className="mx-auto mt-10 grid max-w-[1440px] gap-8 md:grid-cols-3">
          {journal.map((j) => (
            <a
              key={j.src}
              href="https://www.facebook.com/p/PTH-Furniture-AU-100092742324604/"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img src={`${IMG}/${j.src}.webp`} alt="" loading="lazy" className="h-full w-full object-cover object-bottom transition-transform duration-700 group-hover:scale-[1.04]" />
              </div>
              <Eyebrow className="mt-5 text-gold-dark">{j.tag}</Eyebrow>
              <p className="mt-2 font-serif text-2xl leading-snug">{j.en}</p>
              <p className="font-vietnamese text-base text-ash">{j.vi}</p>
            </a>
          ))}
        </div>
      </section>

      {/* 9 — Brand story overlay */}
      <section id="story" className="relative h-[70svh] min-h-[480px] overflow-hidden">
        <img src="/images/parallax/room-nano.webp" alt="" loading="lazy" className="h-full w-full object-cover object-[50%_60%]" />
        <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-end px-6 md:px-20">
          <div className="max-w-md text-right text-linen">
            <h2 className="font-serif text-5xl font-light md:text-6xl">Bring heritage home.</h2>
            <p className="mt-4 font-sans text-lg text-linen/90">
              PTH Furniture brings Vietnamese altar craft to Australian families: solid timber, hand
              carving, and pieces made to be passed down.
            </p>
            <a href="#new" className="mt-8 inline-block bg-linen px-8 py-4 font-sans text-sm uppercase tracking-[0.2em] text-ink hover:bg-gold">
              Shop all
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
