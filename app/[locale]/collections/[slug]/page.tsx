import { redirect } from "next/navigation";
import { Gallery } from "@/components/sections/Gallery";
import { categoryKeys, type PageProps } from "@/lib/data/products";
export default function Category({
  params: { locale, slug },
}: {
  params: PageProps["params"] & { slug: string };
}) {
  const category = categoryKeys.find((key) => key === slug);
  if (!category) redirect(`/${locale}/collections`);
  return <Gallery locale={locale} category={category} />;
}
