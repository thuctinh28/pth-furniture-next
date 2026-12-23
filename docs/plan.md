# Kế hoạch triển khai web PTH Furniture mới (repo pth-furniture-next)

Cập nhật: 22/12/2026. Lộ trình được sắp xếp theo đúng thứ tự Phase 1–9 đã chốt từ team, có gộp thêm các phần trong kế hoạch cũ.
Đây là kế hoạch. Mỗi phase làm trên nhánh preview, gửi ảnh chụp máy tính và điện thoại đặt cạnh nhau để duyệt trước khi đưa lên web thật.

---

## 1. Repo hiện có gì

**Công nghệ đang dùng:** Next.js 14.2 (App Router), React 18, TypeScript, Tailwind CSS 3, next-intl (2 ngôn ngữ `/en` và `/vi`), zustand (lưu trạng thái), GSAP + Lenis (hiệu ứng cuộn), Framer Motion, Three.js / React Three Fiber và model-viewer (3D, AR), Radix UI (dialog, tooltip).

**Phase 1:** Trang chủ và bản xem trước dùng chung giao diện. Các trang bộ sưu tập, danh mục, nghề thủ công, câu chuyện và liên hệ có cả tiếng Việt và tiếng Anh. Khách hỏi giá qua Messenger hoặc gọi 0431 091 777. Cấu hình npm trong repo hỗ trợ cài đặt bằng `npm ci`.

---

## 2. Công nghệ đề xuất

Giữ nguyên Next.js + TypeScript + Tailwind + next-intl đang có, chỉ thêm phần phía sau khi tới phase cần dùng:

| Việc | Đề xuất | Lý do |
|---|---|---|
| Hosting | Vercel | Triển khai Next.js nhanh, có bản preview cho từng nhánh |
| Cơ sở dữ liệu, đăng nhập, lưu ảnh | Supabase (Postgres + Auth + Storage) | Có sẵn gói miễn phí để bắt đầu |
| Kết nối Supabase với Next.js | `@supabase/supabase-js` + `@supabase/ssr` | Cách chuẩn cho App Router |
| Liên hệ ở Phase 1 | Nút FB Messenger / điện thoại | Khách nhắn trực tiếp, chưa cần giỏ hàng |
| Giỏ hàng phía trình duyệt (Phase 5) | zustand (đã có trong repo) + lưu vào localStorage | Không cần thêm thư viện |
| Trạng thái đơn, form | Server Actions của Next.js + kiểm tra dữ liệu bằng zod | Ít phụ thuộc, chạy trên Vercel |
| Thanh toán (nếu có, Phase 5) | Stripe Checkout (AUD) hoặc chuyển khoản | Phổ biến ở Úc, an toàn vì không tự lưu thẻ |
| Email cập nhật đơn (Phase 6) | Resend hoặc dịch vụ gửi email của Supabase | Gửi cập nhật trạng thái cho khách |
| Đo lưu lượng (Phase 4) | Vercel Analytics hoặc Google Analytics 4 + sự kiện bấm Messenger/điện thoại | Biết lượng truy cập và tỷ lệ liên hệ |
| Xem sản phẩm 360° (Phase 8) | Three.js hoặc `<model-viewer>` (đã có trong repo) | Tận dụng thư viện sẵn có |
| Khu quản trị | Trang `/admin` ngay trong cùng dự án Next.js, chỉ tài khoản có quyền admin vào được | Không cần thêm hệ thống riêng |

---

## 3. Lộ trình theo Phase 1–9

### Phase 0 — Nền móng
- Chốt trang chủ `/home-preview` làm trang chủ chính cho `/en` và `/vi`.
- Sửa lỗi cài `npm ci` (xung đột phiên bản `three` với `@google/model-viewer`).

### Phase 1 — Site outlook (Lên web chạy được)
- Mục đích: có một web chạy được sớm.
- Danh sách sản phẩm theo phong cách trang nghiêm, cao cấp, tâm linh, đúng chất đồ thờ.
- Gắn nút **FB Messenger / điện thoại** làm CTA chính (chưa mở giỏ hàng để lên web nhanh).
- Bổ sung các trang cơ bản để tránh link chết: Liên hệ, Giới thiệu (và các link ở menu/chân trang chưa có trang).
- Liên kết thẻ sản phẩm trên trang chủ với danh mục tương ứng.

### Phase 2 — Product detail (Chi tiết sản phẩm)
- Mục đích: khách xem được sản phẩm bằng nhiều ảnh và thông tin chi tiết.
- Trang danh mục `/[locale]/collections/[slug]` và trang chi tiết sản phẩm `/[locale]/products/[slug]`.
- Nhiều ảnh thật cho mỗi sản phẩm; đầy đủ thông số, loại gỗ, kích thước, biến thể (kích thước, màu gỗ, phụ kiện đi kèm).
- Gộp từ kế hoạch cũ: nối Supabase (Postgres + Storage) và làm trang quản trị đơn giản `/admin/products` để thêm/sửa sản phẩm và ảnh mà không cần sửa code.
- Nối các ô danh mục và thẻ sản phẩm trên trang chủ vào các trang này.

### Phase 3 — Credibility (Độ tin cậy)
- Đánh giá / phản hồi của khách hàng thật (testimonies).
- Ảnh xưởng mộc.
- Ảnh đóng gói và giao hàng thực tế.

### Phase 4 — Marketing & Sales
- Tối ưu SEO song ngữ cho `/en` và `/vi` (tiêu đề, mô tả, sitemap, thẻ hreflang, dữ liệu có cấu trúc cho sản phẩm).
- Chạy nội dung Facebook.
- Gắn công cụ đo lưu lượng và tỷ lệ chuyển đổi (số lần bấm Messenger/điện thoại).

### Phase 4.5 — Referrals
- Chương trình giới thiệu khách giảm **5%** (bằng mã hoặc link giới thiệu).

### Phase 5 — Order management (Đơn hàng)
- Gộp từ kế hoạch cũ:
  - Giỏ hàng (tận dụng `zustand` có sẵn), trang giỏ hàng.
  - Checkout.
  - Tự tạo **Purchase Order (đơn đặt hàng)**.
  - Trang quản trị đơn `/admin/orders`: danh sách, lọc theo trạng thái, xem chi tiết, đổi trạng thái, ghi chú nội bộ.
  - Tuỳ chọn tài khoản khách hoặc mua không cần tài khoản (guest checkout).
  - Cổng thanh toán: Stripe (AUD) hoặc chuyển khoản.
- Giá luôn được tính lại ở phía máy chủ khi đặt hàng, không tin giá gửi từ trình duyệt.

### Phase 6 — Fulfillment
- Gửi **email tự động** cập nhật trạng thái xử lý và giao hàng cho khách khi shop đổi trạng thái đơn.

### Phase 7 — Automation
- Chatbot tự động trả lời câu hỏi thường gặp của khách.

### Phase 8 — More product listing improvements
- Xem sản phẩm **360°** (tận dụng Three.js / `model-viewer` đã có trong repo).

### Phase 9 — Analysis & improvements
- Tổng hợp dữ liệu từ các phase trước để hiểu hành vi khách hàng.
- Chạy thử **giá linh hoạt** (flexible pricing).

---

## 4. Rủi ro

- **Dữ liệu sản phẩm:** chưa có danh sách sản phẩm, giá thật, kích thước, ảnh đầy đủ. Đây là việc dễ làm chậm nhất (Phase 1–2).
- **Hàng đặt làm theo yêu cầu:** bàn thờ/tủ thờ làm theo kích thước khó bán theo giá cố định; cần quyết định báo giá hay bán giá sẵn.
- **Giao hàng đồ nặng, cồng kềnh:** phí và cách giao toàn nước Úc cần chốt trước khi tính tiền trong giỏ (Phase 5).
- **Đánh giá khách hàng:** chỉ dùng phản hồi thật, có sự đồng ý của khách.
- **Bảo mật:** trang admin và dữ liệu khách phải được khoá đúng (quyền admin, RLS). Khoá bí mật chỉ để trong biến môi trường trên Vercel, không đưa vào code hay GitHub.
- **Chi phí:** Supabase, Vercel, Stripe và dịch vụ chatbot/email có gói miễn phí lúc đầu nhưng có thể phát sinh phí khi dùng nhiều; cần đồng ý trước khi nâng gói.
- **Chatbot (Phase 7):** cần giới hạn chatbot chỉ trả lời theo thông tin đã duyệt, tránh trả lời sai giá hoặc chính sách.

---

## 5. Các mục cần chốt theo từng phase

**Phase 0–1**
1. Giờ tư vấn qua điện thoại có cần công bố không?
2. Xác nhận tên thương mại cho 8 mẫu đang trưng bày. Khách liên hệ trực tiếp để nhận báo giá.

**Phase 2**
4. Danh sách sản phẩm thật đầy đủ: giá, ảnh, kích thước, loại gỗ; ai cung cấp?
5. Sản phẩm **bán giá cố định** hay nhiều món **báo giá theo yêu cầu** (đặt làm theo kích thước)?
6. Ai dùng trang quản trị `/admin/products`? Có làm `/admin/products` ngay ở Phase 2 hay đợi tới Phase 5?

**Phase 3–4.5**
7. Có sẵn đánh giá khách hàng, ảnh đóng gói/giao hàng để đưa lên không?
8. Cách áp dụng giảm 5% cho giới thiệu: mã, link, hay cả hai? Giảm cho ai (người giới thiệu, người được giới thiệu, hay cả hai)?

**Phase 5**
9. Có **thanh toán online** (Stripe) không, hay chỉ chuyển khoản / trả khi giao?
10. Có cho **mua không cần tài khoản** (guest checkout) không?
11. **Phí giao hàng** tính thế nào (theo bang, theo món, miễn phí, nhận tại xưởng/showroom)?
12. Web giữ **2 ngôn ngữ** Anh/Việt cho cả phần mua hàng và admin không?
