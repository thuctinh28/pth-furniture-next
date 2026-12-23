import Image from "next/image";
import Link from "next/link";
import {
  Actions,
  Facebook,
  navigation,
  type Language,
} from "@/components/layout/Shared";
import { copy } from "@/lib/data/products";

const stories = {
  craftsmanship: {
    image: "j3",
    alt: copy("Dragon carved in timber", "Rồng chạm trên gỗ"),
    headline: copy("Following the grain", "Theo từng thớ gỗ"),
    lead: copy(
      "Look closely at the dragon’s scales. Each catches the light at a slightly different angle.",
      "Nhìn gần, bạn sẽ thấy từng vảy rồng đón ánh sáng ở một góc khác nhau.",
    ),
    body: copy(
      "In Đồng Nai, carvers work with the direction of the grain. A shallow cut traces a fine line. A deeper one leaves a shadow beneath a curl of the dragon’s mane.",
      "Ở Đồng Nai, người thợ lựa chiều thớ gỗ để đưa đục. Nhát đục nông vạch một nét mảnh. Nhát sâu hơn tạo khoảng bóng dưới từng lọn bờm rồng.",
    ),
  },
  story: {
    image: "story",
    alt: copy(
      "A family altar in warm light",
      "Gian thờ gia đình trong ánh đèn ấm",
    ),
    headline: copy("A place for remembrance", "Một góc nhớ nhà"),
    lead: copy(
      "In many Vietnamese homes, a fresh bowl of fruit and a stick of incense are a way of saying that someone is remembered.",
      "Trong nhiều gia đình Việt, đĩa trái cây tươi và nén hương thơm là lời thưa gửi với ông bà.",
    ),
    body: copy(
      "PTH Furniture brings timber pieces from Đồng Nai to families across Australia. We help you choose an altar that fits your home and the rituals your family keeps.",
      "PTH Furniture mang những món đồ gỗ từ Đồng Nai đến với các gia đình trên khắp nước Úc. Chúng tôi cùng bạn chọn bàn thờ vừa với căn nhà và hợp với nếp thờ cúng của gia đình.",
    ),
  },
  contact: {
    image: "consult",
    alt: copy(
      "Timber altar with a brass incense burner",
      "Bàn thờ gỗ với lư hương bằng đồng",
    ),
    headline: copy("Let’s plan your space", "Cùng bạn chọn đồ gỗ"),
    lead: copy(
      "Australia-wide consultation, custom sizing and delivery.",
      "Tư vấn, đặt theo kích thước và giao hàng toàn nước Úc.",
    ),
    body: copy(
      "Send a photo of your room, the available width and your suburb. We’ll help you choose a piece and prepare a quote.",
      "Bạn có thể gửi ảnh căn phòng, chiều rộng vị trí đặt đồ và tên khu vực đang ở. Chúng tôi sẽ tư vấn mẫu phù hợp và gửi báo giá.",
    ),
  },
};
export function Editorial({
  locale,
  section,
  preview = false,
}: Language & { section: keyof typeof stories; preview?: boolean }) {
  const entry = stories[section];
  const Heading = preview ? "h2" : "h1";
  return (
    <section className="editorial">
      <div className="relative min-h-[36svh] md:min-h-[78svh]">
        <Image
          fill
          unoptimized
          className="object-cover"
          src={`/images/preview/${entry.image}.webp`}
          alt={entry.alt[locale]}
        />
      </div>
      <div className="self-center px-[6vw] py-14">
        <p className="kicker">{navigation[section][locale]}</p>
        <Heading>{entry.headline[locale]}</Heading>
        <p className="my-6 text-lg">{entry.lead[locale]}</p>
        {!preview && <p className="mb-8">{entry.body[locale]}</p>}
        {preview ? (
          <Link className="text-link" href={`/${locale}/${section}`}>
            {navigation[section][locale]} →
          </Link>
        ) : section === "contact" ? (
          <>
            <Actions locale={locale} />
            <Facebook locale={locale} />
          </>
        ) : (
          <Link className="text-link" href={`/${locale}/collections`}>
            {navigation.collections[locale]} →
          </Link>
        )}
      </div>
    </section>
  );
}
