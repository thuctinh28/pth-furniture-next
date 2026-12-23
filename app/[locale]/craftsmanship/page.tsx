import { Editorial } from "@/components/sections/Editorial";
import type { PageProps } from "@/lib/data/products";
export default function Page({ params: { locale } }: PageProps) {
  return <Editorial locale={locale} section="craftsmanship" />;
}
