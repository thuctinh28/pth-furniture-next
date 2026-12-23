import { Gallery } from "@/components/sections/Gallery";
import type { PageProps } from "@/lib/data/products";
export default function Collections({ params: { locale } }: PageProps) {
  return <Gallery locale={locale} />;
}
