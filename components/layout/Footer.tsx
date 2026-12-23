import { Actions, Brand, Facebook, Links, type Language } from "./Shared";
export function Footer({ locale }: Language) {
  return (
    <footer className="border-t border-[#B48A4E]/40 bg-[#F5EFE4] px-[6vw] py-14 grid gap-9 lg:grid-cols-[1fr_1fr_auto]">
      <div>
        <Brand locale={locale} />
        <p className="mt-6 text-sm max-w-xs">
          {locale === "vi"
            ? "Tư vấn, đặt theo kích thước và giao hàng toàn nước Úc."
            : "Australia-wide consultation, custom sizing and delivery."}
        </p>
      </div>
      <nav className="grid gap-3 text-sm">
        <Links locale={locale} />
      </nav>
      <div>
        <Actions locale={locale} />
        <Facebook locale={locale} />
      </div>
    </footer>
  );
}
