"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Actions, Brand, Links, type Language } from "./Shared";

export function Header({ locale }: Language) {
  const path = usePathname();
  const other = locale === "vi" ? "en" : "vi";
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-[#FAF6EE]/90 backdrop-blur-md border-b border-[#251A14]/10 text-[#251A14]">
      <div
        className="bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand locale={locale} />
        <nav className="hidden md:flex gap-[3vw]">
          <Links locale={locale} />
        </nav>
        <div className="flex gap-5 items-center">
          <Link
            href={path.replace(/^\/(en|vi)(?=\/|$)/, "/" + other)}
            lang={other}
            className="tracking-widest uppercase"
            aria-label={other === "vi" ? "Tiếng Việt" : "English"}
          >
            {other}
          </Link>
          <button
            className="md:hidden w-8 h-11 text-2xl"
            aria-expanded={open}
            aria-controls="drawer"
            aria-label={open ? (locale === "vi" ? "Đóng" : "Close") : "Menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? (
              "×"
            ) : (
              <span className="block border-y border-current h-2 w-6" />
            )}
          </button>
        </div>
      </div>
      <nav
        id="drawer"
        className="drawer md:hidden"
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      >
        <Links locale={locale} />
        <Actions locale={locale} />
      </nav>
    </header>
  );
}
