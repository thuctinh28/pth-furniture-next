import Link from "next/link";
import type { Locale } from "@/lib/i18n/request";
import { copy } from "@/lib/data/products";

export type Language = { locale: Locale };
export const facebook =
  "https://www.facebook.com/p/PTH-Furniture-AU-100092742324604/";
export const messenger = "https://m.me/100092742324604";
export const navigation = {
  collections: copy("Collections", "Bộ sưu tập"),
  craftsmanship: copy("Craftsmanship", "Nghề thủ công"),
  story: copy("Our Story", "Câu chuyện"),
  contact: copy("Contact", "Liên hệ"),
};
export function Brand({ locale }: Language) {
  return (
    <Link className="brand" href={`/${locale}`}>
      PTH<small>Furniture</small>
    </Link>
  );
}
export function Links({ locale }: Language) {
  return (
    <>
      {Object.entries(navigation).map(([path, title]) => (
        <Link key={path} href={`/${locale}/${path}`}>
          {title[locale]}
        </Link>
      ))}
    </>
  );
}
export function Actions({ locale }: Language) {
  return (
    <div className="actions">
      <a href={messenger} target="_blank" rel="noopener noreferrer">
        <svg
          aria-hidden
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M4 18a10 10 0 1 1 5 3l-5 1z" />
          <path
            d="m6 15 5-6 3 3 4-3-5 6-3-3z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
        {locale === "vi" ? "Nhắn FB Messenger" : "FB Messenger"}
      </a>
      <a href="tel:+61431091777">
        <svg
          aria-hidden
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M3 3h5l2 5-3 3q2 4 6 6l3-3 5 2v5C11 23 1 13 3 3Z" />
        </svg>
        {locale === "vi" ? "Gọi" : "Call"} 0431 091 777
      </a>
    </div>
  );
}
export function Facebook({ locale }: Language) {
  return (
    <a
      className="text-link"
      href={facebook}
      target="_blank"
      rel="noopener noreferrer"
    >
      {locale === "vi" ? "Trang Facebook chính thức" : "Official Facebook Page"}{" "}
      ↗
    </a>
  );
}
