import type { Locale } from "@/lib/i18n/request";

export const copy = (en: string, vi: string) => ({ en, vi });
export const categories = {
  altars: copy("Altars", "Bàn thờ"),
  cabinets: copy("Altar Cabinets", "Tủ thờ"),
  sculptures: copy("Wood Sculptures", "Tượng gỗ"),
  furniture: copy("Wood Furniture", "Nội thất gỗ"),
};
export type Category = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as Category[];
export type PageProps = { params: { locale: Locale } };

function piece(
  id: string,
  slug: string,
  category: Category,
  name: ReturnType<typeof copy>,
  woodNote: ReturnType<typeof copy>,
  featured = false,
) {
  return {
    id,
    slug,
    category,
    name,
    woodNote,
    featured,
    image: `/images/preview/${id}.webp`,
    dimensionsNote: copy(
      "Ask about sizing for your space.",
      "Tư vấn kích thước theo không gian nhà bạn.",
    ),
  };
}

export const products = [
  piece(
    "p1",
    "rosewood-altar",
    "altars",
    copy("Rosewood altar table", "Bàn thờ gỗ hương"),
    copy(
      "A carved apron frames the warm grain of rosewood.",
      "Yếm bàn chạm nổi tôn sắc ấm của vân gỗ hương.",
    ),
    true,
  ),
  piece(
    "p2",
    "tiered-cabinet",
    "cabinets",
    copy("Tiered altar cabinet", "Tủ thờ nhiều tầng"),
    copy(
      "Carved pillars frame three tiers of open shelves.",
      "Ba tầng thờ mở, hai bên là đôi cột chạm nổi.",
    ),
    true,
  ),
  piece(
    "p8",
    "rearing-horse",
    "sculptures",
    copy("The rearing horse", "Tượng ngựa tung vó"),
    copy(
      "A flowing mane carved in sweeping curves.",
      "Từng lọn bờm uốn theo thế ngựa vươn mình.",
    ),
    true,
  ),
  piece(
    "cat-furniture",
    "carved-bed",
    "furniture",
    copy("Carved timber bed", "Giường gỗ chạm hoa"),
    copy(
      "A gently arched headboard with a floral relief.",
      "Đầu giường uốn vòm, điểm hoa văn chạm nổi.",
    ),
  ),
  piece(
    "p5",
    "altar-pair",
    "altars",
    copy("Altar and companion shrine", "Bàn thờ và am thờ"),
    copy(
      "Matching carved edges unite the two pieces.",
      "Đường viền chạm đồng điệu trên bàn và am thờ.",
    ),
  ),
  piece(
    "p6",
    "panelled-cabinet",
    "cabinets",
    copy("Panelled altar cabinet", "Tủ thờ cánh gỗ"),
    copy(
      "Recessed door panels beneath a stepped top.",
      "Cánh tủ soi pano bên dưới mặt thờ giật cấp.",
    ),
  ),
  piece(
    "s1",
    "laughing-buddha",
    "sculptures",
    copy("Laughing Buddha", "Tượng Di Lặc"),
    copy(
      "Rounded folds of timber fall around a smiling face.",
      "Nếp áo tròn mềm ôm lấy dáng ngồi an nhiên.",
    ),
  ),
  piece(
    "tile-furniture",
    "carved-chest",
    "furniture",
    copy("Three-drawer chest", "Tủ ba ngăn chạm nổi"),
    copy(
      "Carved drawer fronts with curved brass-toned handles.",
      "Mặt ngăn kéo chạm nổi, điểm tay nắm cong màu đồng.",
    ),
  ),
];
