import Image from "next/image";
import Link from "next/link";
import { ParallaxComponent } from "@/components/ui/parallax-scrolling";
import { RevealSlider } from "@/components/ui/reveal-slider";
import { categories, categoryKeys, type PageProps } from "@/lib/data/products";
import { Actions, navigation } from "@/components/layout/Shared";
import { Gallery } from "./Gallery";
import { Editorial } from "./Editorial";

const tiles = {
  altars: "altar",
  cabinets: "cabinet",
  sculptures: "statue",
  furniture: "furniture",
};

export default function HomeContent({ params: { locale } }: PageProps) {
  const vi = locale === "vi";
  return (
    <>
      <ParallaxComponent locale={locale} />
      <Gallery locale={locale} featured />
      <nav
        className="grid grid-cols-2 md:grid-cols-4 gap-1"
        aria-label={navigation.collections[locale]}
      >
        {categoryKeys.map((key) => (
          <Link
            className="relative aspect-[3/5] group overflow-hidden"
            key={key}
            href={`/${locale}/collections/${key}`}
          >
            <Image
              fill
              unoptimized
              src={`/images/preview/tile-${tiles[key]}.webp`}
              alt=""
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <h3 className="absolute inset-x-2 top-[7%] text-center">
              {categories[key][locale]}
            </h3>
          </Link>
        ))}
      </nav>
      <section className="text-center px-6 py-24">
        <h2 lang="vi" className="italic">
          Uống nước nhớ nguồn.
        </h2>
        {!vi && (
          <p className="mt-5">When you drink the water, remember its source.</p>
        )}
        <Link className="text-link" href={`/${locale}/story`}>
          {navigation.story[locale]} →
        </Link>
      </section>
      <Editorial locale={locale} section="craftsmanship" preview />
      <section className="gallery">
        <p className="kicker">
          {vi ? "Tư vấn theo không gian" : "Personal consultation"}
        </p>
        <h2>{vi ? "Gian thờ trong nhà bạn" : "An altar in your home"}</h2>
        <RevealSlider
          className="aspect-[4/3] max-w-4xl mx-auto my-10"
          before={{
            src: "/images/preview/reveal-empty.webp",
            alt: vi ? "Phòng trống" : "Empty room",
          }}
          after={{
            src: "/images/preview/reveal-altar.webp",
            alt: vi ? "Gian thờ" : "Furnished altar space",
          }}
          beforeLabel={vi ? "Trước" : "Before"}
          afterLabel={vi ? "Sau" : "After"}
        />
        <p className="mb-6">
          {vi
            ? "Tư vấn kích thước và giao hàng toàn nước Úc."
            : "Custom sizing and delivery across Australia."}
        </p>
        <div className="flex justify-center">
          <Actions locale={locale} />
        </div>
        <Link className="text-link" href={`/${locale}/contact`}>
          {navigation.contact[locale]} →
        </Link>
      </section>
    </>
  );
}
