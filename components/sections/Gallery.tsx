import Image from "next/image";
import Link from "next/link";
import {
  categories,
  categoryKeys,
  products,
  type Category,
} from "@/lib/data/products";
import { Actions, navigation, type Language } from "@/components/layout/Shared";

export function Gallery({
  locale,
  category,
  featured = false,
}: Language & { category?: Category; featured?: boolean }) {
  const vi = locale === "vi";
  const path = `/${locale}/collections`;
  const Heading = featured ? "h2" : "h1";
  const selection = products.filter((item) =>
    featured ? item.featured : !category || item.category === category,
  );
  return (
    <section className="gallery">
      <p className="kicker">
        {featured ? navigation.collections[locale] : "PTH Furniture"}
      </p>
      <Heading>
        {featured
          ? vi
            ? "Tác phẩm chọn lọc"
            : "Selected pieces"
          : category
            ? categories[category][locale]
            : navigation.collections[locale]}
      </Heading>
      {!featured && (
        <nav className="filters" aria-label={vi ? "Danh mục" : "Categories"}>
          <Link href={path} aria-current={!category ? "page" : undefined}>
            {vi ? "Tất cả" : "All"}
          </Link>
          {categoryKeys.map((key) => (
            <Link
              key={key}
              aria-current={category === key ? "page" : undefined}
              href={path + "/" + key}
            >
              {categories[key][locale]}
            </Link>
          ))}
        </nav>
      )}
      <div className="grid gap-x-6 gap-y-14 mt-10 sm:grid-cols-2 lg:grid-cols-3">
        {selection.map((item) => (
          <article
            key={item.id}
            id={item.slug}
            className="flex flex-col text-left"
          >
            <Link className="group block" href={path + "/" + item.category}>
              <div className="relative aspect-square overflow-hidden">
                <Image
                  fill
                  unoptimized
                  className="object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
                  src={item.image}
                  alt={item.name[locale]}
                />
                <span className="absolute top-4 left-4 bg-[#faf6ee]/95 py-2 px-3 text-xs">
                  {categories[item.category][locale]}
                </span>
              </div>
              <h3>{item.name[locale]}</h3>
            </Link>
            <p className="text-sm mb-2">{item.woodNote[locale]}</p>
            <p className="text-sm mb-5">{item.dimensionsNote[locale]}</p>
            <p className="mt-auto mb-3 text-[#511612] font-medium">
              {vi ? "Liên hệ tư vấn & báo giá" : "Enquire for Pricing"}
            </p>
            <Actions locale={locale} />
          </article>
        ))}
      </div>
      {featured && (
        <Link href={path} className="text-link mt-12">
          {vi ? "Xem toàn bộ bộ sưu tập" : "View all collections"} →
        </Link>
      )}
    </section>
  );
}
