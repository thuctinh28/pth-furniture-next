import { useTranslations } from "next-intl";
import Link from "next/link";

const FACEBOOK_PAGE = "https://www.facebook.com/p/PTH-Furniture-AU-100092742324604/";
const MESSENGER = "https://m.me/100092742324604";

export function Footer({ locale }: { locale: string }) {
  const t = useTranslations("footer");

  // In-page anchors — no /collections, /craftsmanship, /story or /contact
  // pages exist yet (Phase 2+); see components/layout/Header.tsx.
  const links = [
    { label: t("collections"), href: "#new" },
    { label: t("craft"), href: "#craft" },
    { label: t("story"), href: "#story" },
    { label: t("contact"), href: "#contact" },
  ];

  return (
    <footer className="bg-ink text-linen relative overflow-hidden">
      {/* Latticework — lưới gỗ texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-luoi-go-dark opacity-30 pointer-events-none"
      />

      <div className="relative z-content">
        {/* ── Main footer body ─────────────────────────────────── */}
        <div className="px-6 md:px-16 lg:px-24 pt-24 pb-16">
          <div className="grid lg:grid-cols-asymm-left gap-16 lg:gap-24">

            {/* Brand column */}
            <div className="flex flex-col justify-between gap-12">
              {/* Logo + tagline */}
              <div>
                <div className="flex items-end gap-3 mb-6">
                  <span className="font-serif text-3xl tracking-[0.12em] text-linen leading-none">PTH</span>
                  <span className="font-sans text-[0.55rem] tracking-[0.3em] text-linen/40 uppercase pb-1">Furniture</span>
                  <span aria-hidden="true" className="font-serif text-gold/30 text-sm tategaki-upright pb-1">
                    {t("charsDecoration")}
                  </span>
                </div>
                <p className="font-serif text-display-md text-linen/80 leading-tight max-w-xs whitespace-pre-line">
                  {t("tagline")}
                </p>
              </div>

              {/* Contact details — real channels only: phone, Messenger, FB page */}
              <div className="space-y-2">
                <a
                  href="tel:+61431091777"
                  className="block font-sans text-caption text-linen/50 hover:text-gold transition-colors duration-300 tracking-[0.08em]"
                >
                  {t("phone")}
                </a>
                <a
                  href={MESSENGER}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-sans text-caption text-linen/50 hover:text-gold transition-colors duration-300 tracking-[0.08em]"
                >
                  {t("messenger")}
                </a>
                <a
                  href={FACEBOOK_PAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-sans text-caption text-linen/50 hover:text-gold transition-colors duration-300 tracking-[0.08em]"
                >
                  {t("facebook")}
                </a>
              </div>
            </div>

            {/* Nav column — same in-page anchors as the header */}
            <div className="space-y-6">
              <p className="font-sans text-caption tracking-[0.25em] uppercase text-linen/30">
                {t("collections")}
              </p>
              <ul className="space-y-3">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={`/${locale}${href}`}
                      className="font-sans text-body-sm text-linen/60 hover:text-linen transition-colors duration-300"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* ── Bottom bar ───────────────────────────────────────── */}
        <div className="px-6 md:px-16 lg:px-24 py-6 border-t border-linen/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-caption text-linen/30">{t("copyright")}</p>
          <p className="font-sans text-caption text-linen/20 italic">{t("madeWith")}</p>
        </div>
      </div>
    </footer>
  );
}
