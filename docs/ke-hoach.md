# Kế hoạch xây dựng Website Cẩm nang Sử dụng Gemini (Bước 1)

## 1. Lựa chọn công nghệ & lý do

**Công nghệ đề xuất:** **Astro (bản tĩnh — Static Site Generation)** kết hợp **Markdown Content Collections**, CSS thuần có hệ biến thiết kế (*design tokens*), font chữ tự lưu trong dự án (`@fontsource`), và một lượng rất nhỏ JavaScript thuần (*vanilla JS*) chỉ cho các tính năng tương tác (sao chép prompt, tìm kiếm không dấu, lưu tiến độ, chế độ sáng/tối, accordion, phóng to ảnh).

### So sánh nhanh 3 lựa chọn phổ biến

| Tiêu chí | **Astro (Khuyên dùng)** | VitePress | Docusaurus |
|---|---|---|---|
| **Tốc độ tải trên 4G yếu / điện thoại cũ** | **Nhanh nhất** — xuất ra HTML tĩnh thuần, mặc định không gửi JS thừa | Nhanh, nhưng luôn tải thêm lõi Vue (~40–70KB) | Chậm nhất — tải cả lõi React (~150KB+) |
| **Người không rành code sửa nội dung `.md`** | **Rất dễ** — chỉ sửa file `.md` trong thư mục nội dung | Dễ | Dễ |
| **Tự do thiết kế Mobile-first & thành phần riêng** | **Toàn quyền** — làm chuẩn thẻ prompt, bảng tự biến thành thẻ ở 375px, khung `[CHÈN ẢNH]` tự đổi thành ảnh thật, thanh cố định điện thoại | Gò bó theo khung tài liệu lập trình mặc định, khó tùy biến sâu | Gò bó, giao diện nặng mùi tài liệu kỹ thuật |
| **Không phụ thuộc ngoài / Cloudflare** | **Hoàn hảo** — build ra thư mục `dist/` tĩnh, sẵn file `wrangler.jsonc` hoặc đẩy thẳng Cloudflare Pages | Tốt | Tốt nhưng build nặng hơn |

> **Giải thích đơn giản:** Astro hoạt động như một "máy in trang web sẵn" — nó chuyển toàn bộ file Markdown thành các trang HTML nhẹ như tờ giấy trước khi đưa lên mạng. Nhân viên mở bằng điện thoại 4G yếu ở xưởng sẽ thấy chữ và nút bấm hiện ra gần như tức thì.

---

## 2. Cấu trúc thư mục dự án

```text
Camnag/
├── Cam_Nang_Co_Ban_Gemini_Day_Du_Muc_1_8.docx   # File Word gốc (GIỮ NGUYÊN, không sửa)
├── noi-dung-goc/                                 # 8 file nguồn Markdown gốc (GIỮ NGUYÊN sau khi tạo)
│   ├── muc-1.md ... muc-8.md
├── docs/                                         # Tài liệu dự án
│   ├── phan-tich-site-mau.md                     # Phân tích site mẫu (đã hoàn thành)
│   ├── ke-hoach.md                               # Bản kế hoạch này
│   ├── tham-chieu/                               # 15 ảnh chụp site mẫu (1440px, 390px, 375px)
│   └── kiem-thu/                                 # Ảnh bằng chứng kiểm thử (Bước 5)
├── public/
│   ├── anh/                                      # Thư mục đặt ảnh chụp màn hình thật (thay khung giữ chỗ)
│   ├── favicon.svg                               # Biểu tượng tab trình duyệt theo màu chủ đạo
│   └── og-image.svg                              # Ảnh chia sẻ nội bộ
├── src/
│   ├── content/
│   │   ├── muc/                                  # Bản sao Markdown hiển thị trên web (muc-1.md..muc-8.md)
│   │   ├── bo-phan/                              # Prompt theo bộ phận (tự cập nhật menu!)
│   │   │   └── _mau-bo-phan.md                   # File mẫu cho người không chuyên copy tạo bộ phận mới
│   │   └── trang/                                # Các trang phụ (chinh-sach-ai.md)
│   ├── components/                               # Thành phần dùng lại (Header, MobileNav, PromptCard, SearchModal, Checklist, DayTracker...)
│   ├── layouts/                                  # Khung trang chuẩn (BaseLayout, GuideLayout)
│   ├── lib/                                      # Xử lý Markdown đặc thù (remark/rehype plugin), tìm kiếm bỏ dấu tiếng Việt
│   ├── pages/                                    # Các đường dẫn trang web
│   └── styles/                                   # Hệ thiết kế (tokens.css, global.css, print.css)
├── astro.config.mjs                              # Cấu hình Astro (output static + plugin xử lý Markdown)
├── wrangler.jsonc                                # Cấu hình sẵn để đưa lên Cloudflare Workers / Pages
├── .gitignore                                    # Loại trừ node_modules, dist, .env, file tạm
└── README.md                                     # Hướng dẫn tiếng Việt dễ hiểu cho người không chuyên
```

---

## 3. Sơ đồ trang (Sitemap) & Phương án tách Mục 8

### Sơ đồ các trang chính

- `/` — **Trang chủ:**
  - Tên cẩm nang (*Cẩm nang cơ bản sử dụng Gemini*) + 1 câu giới thiệu gọn.
  - Nút hành động lớn **"Bắt đầu từ Mục 1"**.
  - 2 lối tắt nổi bật dành cho người đang vội: **"Tôi muốn gửi file cho Gemini"** (→ `/muc-3/`) và **"Tìm prompt mẫu"** (→ `/muc-6/`).
  - Thanh tiến độ học tổng quát (ví dụ: *"Đã đọc 2/8 mục"* — lưu trình duyệt).
  - Lưới **8 thẻ mục** (`Mục 1` đến `Mục 8`) hiển thị số mục, tiêu đề, mô tả 1 dòng và dấu tích nếu đã đọc.
  - Liên kết nhanh tới **Prompt theo bộ phận** (`/bo-phan/`) và **Chính sách AI công ty** (`/chinh-sach-ai/`).
- `/muc-1/` đến `/muc-7/` — **7 trang mục nội dung chính** (mỗi trang có: thẻ "Bạn sẽ làm được", nội dung chuẩn hóa, thẻ "Nhớ nhanh", nút đánh dấu "Đã đọc xong mục này", nút Trước / Sau).
- `/muc-6/` — **Thư viện 10 prompt dùng chung:** Mỗi prompt là một thẻ nổi bật có nhãn `PROMPT MẪU` + nút **Sao chép** một chạm + liên kết sang khu vực bộ phận `/bo-phan/`.
- `/bo-phan/` — **Thư viện prompt theo bộ phận (hiện trống):**
  - Tự động đọc tất cả file `.md` trong `src/content/bo-phan/` (bỏ qua file bắt đầu bằng dấu `_` như `_mau-bo-phan.md`).
  - Khi chưa có bộ phận nào: hiển thị khung trạng thái rõ ràng *"Đang bổ sung theo từng bộ phận"*, kèm bảng khung 6 cột chuẩn (*Bộ phận | Công việc thường gặp | Prompt mẫu | File gửi kèm | Kết quả mong đợi | Lưu ý kiểm tra*) và hướng dẫn ngắn cách thêm bộ phận mới.
  - Khi thêm file mới (ví dụ `to-may.md`), trang `/bo-phan/to-may/` tự sinh và menu `/bo-phan/` tự cập nhật ngay.
- `/chinh-sach-ai/` — **Chính sách AI của công ty:** Trang chờ nội dung với nhãn nổi bật **`[Bổ sung sau theo quy định nội bộ]`**, khung mục gợi ý và nút quay lại Mục 7 (*Dùng an toàn*).
- `/404.html` — **Trang không tìm thấy:** Thân thiện, có nút lớn về Trang chủ và lối tắt sang Mục 6 (*Tìm prompt mẫu*).

### Đề xuất phương án tách Mục 8 (Cần bạn duyệt)

Thực tế trong tài liệu gốc, **Mục 8** gồm 3 phần khác hẳn nhau về cách dùng:
1. **10 câu hỏi thường gặp** (tra cứu khi gặp lỗi)
2. **Lộ trình 7 ngày** — mỗi ngày chỉ gồm **1 việc nhỏ 10 phút (1–2 dòng)**, khác với site mẫu (mỗi ngày dài cả chục màn hình)
3. **Checklist tự kiểm tra 5 ý** (đánh giá cuối khóa)

> **Lưu ý về tách `/ngay-1/` đến `/ngay-7/`:** Vì mỗi ngày trong nội dung gốc chỉ có 1 câu ngắn (~15–20 chữ), nếu tách thành 7 trang riêng sẽ làm mỗi trang rất trống và buộc công nhân bấm chuyển trang 7 lần trên điện thoại.

- **Phương án A (Khuyên dùng):** Tách thành **3 trang gọn đúng chức năng**:
  1. `/muc-8/` — **Hỏi nhanh đáp gọn (10 FAQ)**: dạng accordion đóng/mở + ô lọc nhanh không dấu; đầu/cuối trang có 2 thẻ lớn dẫn sang Lộ trình 7 ngày và Tự đánh giá.
  2. `/lo-trinh-7-ngay/` — **Lộ trình 7 ngày (mỗi ngày 10 phút)**: 7 thẻ ngày xếp gọn trên 1 trang, mỗi thẻ có ô tick **"Đã làm"** lưu trình duyệt, thanh tiến độ **"Bạn đã hoàn thành x/7 ngày"**, kèm nút dẫn tới mục liên quan để ôn nhanh.
  3. `/tu-danh-gia/` — **Checklist tự kiểm tra (5 tiêu chí)**: 5 ô tick lớn dễ bấm, lưu trình duyệt, tick đủ 5/5 hiện lời chúc mừng + nút về trang chủ/thư viện prompt.
- **Phương án B (Dự phòng):** Gộp cả 3 phần trong 1 trang `/muc-8/` (dài hơn, có mục lục nhảy nhanh giữa 3 phần).

---

## 4. Hai phương án Màu sắc & Font chữ (Cần bạn chọn 1)

Cả hai phương án đều:
- Dùng **Chế độ Sáng làm mặc định** (dễ đọc dưới ánh đèn nhà xưởng, ngoài trời, khi in giấy) và có nút chuyển **Chế độ Tối** (học phong cách sắc nét, êm mắt của site mẫu), tự nhớ lựa chọn người dùng.
- Đạt chuẩn tương phản **WCAG 2.1 AA** (tối thiểu `4.5:1` cho chữ thường, `3:1` cho chữ lớn/nút bấm).
- **Font chữ tự lưu 100% trong dự án** (không gọi Google Fonts từ ngoài), hỗ trợ đầy đủ dấu tiếng Việt.

### Phương án 1 (Khuyên dùng): "Xanh Xưởng & Hổ Phách"
*Lấy cảm hứng trực tiếp từ màu xanh navy chuyên nghiệp của tài liệu gốc Team OPEX, làm hiện đại hơn và kết hợp tông hổ phách ấm tạo cảm giác thân thiện, tin cậy.*

- **Font chữ:** `Be Vietnam Pro` (thiết kế chuyên cho tiếng Việt, dấu sắc/hỏi/ngã rất thoáng ở cỡ 16px trên điện thoại) + `JetBrains Mono` (cho khối prompt và nhãn mục).
- **Bảng màu & Tỷ lệ tương phản:**

| Vai trò | Chế độ Sáng (Mặc định) | Chế độ Tối | Tỷ lệ tương phản (chữ / nền) |
|---|---|---|---|
| Nền trang | `#F8FAFC` | `#0B0F17` | — |
| Nền thẻ (*Card*) | `#FFFFFF` (viền `#E2E8F0`) | `#131A26` (viền `#243044`) | — |
| Chữ chính | `#0F172A` | `#F1F5F9` | Sáng: **17.4:1** / Tối: **15.1:1** (AAA) |
| Chữ phụ | `#475569` | `#94A3B8` | Sáng: **7.5:1** / Tối: **6.3:1** (AA+) |
| Màu chủ đạo (*Primary* / Nút chính) | `#1D4ED8` (chữ `#FFFFFF`) | `#2563EB` (nút) / `#60A5FA` (link) | Nút sáng: **6.7:1** / Link tối: **7.4:1** |
| Hộp "Nhớ nhanh" / Điểm nhấn ấm | Nền `#FFFBEB`, viền `#D97706`, chữ `#78350F` | Nền `#2A1F0D`, viền `#F59E0B`, chữ `#FDE68A` | Sáng: **9.3:1** / Tối: **11.2:1** |
| Cảnh báo bảo mật (`⚠️` dữ liệu) | Nền `#FEF2F2`, viền `#DC2626`, chữ `#991B1B` | Nền `#2A1215`, viền `#F87171`, chữ `#FECACA` | Sáng: **7.4:1** / Tối: **10.5:1** |
| Tích cực / Đạt (`✅`) | Nền `#F0FDF4`, viền `#15803D`, chữ `#166534` | Nền `#0D2418`, viền `#4ADE80`, chữ `#BBF7D0` | Sáng: **6.8:1** / Tối: **11.4:1** |

### Phương án 2: "Xanh Ngọc Ấm & Gốm Đất"
*Tông giấy kem ấm dịu mắt như cuốn sổ tay cầm tay, giảm ánh sáng xanh khi đọc lâu trên điện thoại.*

- **Font chữ:** `Plus Jakarta Sans` (mềm mại, hiện đại, tiếng Việt đẹp) + `JetBrains Mono`.
- **Bảng màu & Tỷ lệ tương phản:**

| Vai trò | Chế độ Sáng (Mặc định) | Chế độ Tối | Tỷ lệ tương phản (chữ / nền) |
|---|---|---|---|
| Nền trang | `#FAF8F5` | `#111312` | — |
| Nền thẻ (*Card*) | `#FFFFFF` (viền `#E7E2DA`) | `#1A1E1C` (viền `#2D3330`) | — |
| Chữ chính | `#1C1917` | `#F5F5F4` | Sáng: **16.9:1** / Tối: **15.4:1** (AAA) |
| Chữ phụ | `#57534E` | `#A8A29E` | Sáng: **7.2:1** / Tối: **6.4:1** (AA+) |
| Màu chủ đạo (*Primary*) | `#0F766E` (chữ `#FFFFFF`) | `#0F766E` (nút) / `#2DD4BF` (link) | Nút: **5.4:1** / Link tối: **9.8:1** |
| Màu nhấn ấm (*Accent*) | `#C2410C` (chữ `#FFFFFF`) | `#FB923C` (nhấn) | Sáng: **5.1:1** / Tối: **7.6:1** |
| Cảnh báo bảo mật (`⚠️`) | Nền `#FEF2F2`, viền `#DC2626`, chữ `#991B1B` | Nền `#2A1215`, viền `#F87171`, chữ `#FECACA` | Sáng: **7.4:1** / Tối: **10.5:1** |

---

## 5. Thiết kế 9 thành phần giao diện đặc thù (tự động từ Markdown)

Người quản trị sau này **chỉ cần viết Markdown đơn giản** — website sẽ tự nhận diện và biến thành giao diện đẹp, đồng nhất:

1. **Khối Prompt mẫu (Tính năng quan trọng nhất):**
   - Dùng khối code Markdown (```` ```prompt ````).
   - Hiển thị thành thẻ nổi bật có thanh đầu ghi nhãn **`PROMPT MẪU`** và nút **`Sao chép`** kích thước lớn (tối thiểu `44×44px`, chạm 1 ngón trên điện thoại dễ dàng).
   - Bấm xong đổi màu xanh lá + báo **`Đã sao chép ✓`** trong 2,5 giây; có cơ chế dự phòng cho trình duyệt điện thoại cũ để đảm bảo luôn sao chép được.
   - Các phần cần điền trong ngoặc vuông `[...]` được tô nhẹ màu nổi để nhân viên nhìn phát biết cần thay chỗ nào.
2. **Hộp nổi bật tự nhận theo biểu tượng đầu dòng:**
   - Dòng/khối bắt đầu bằng `💡` → tự đóng khung hộp **"Mẹo"** (tông xanh dịu / vàng nhạt).
   - Dòng/khối bắt đầu bằng `⚠️` → tự đóng khung hộp **"Lưu ý"**; nếu liên quan đến dữ liệu/mật/cấm/cảnh báo → tự chuyển sang kiểu **CẢNH BÁO BẢO MẬT** viền đỏ nổi bật.
   - Các dòng `✅` / `❌` → luôn đi kèm cả biểu tượng, chữ rõ ràng và màu tương phản (không dựa vào màu đơn thuần).
3. **Thẻ "Bạn sẽ làm được" (đầu bài) & "Nhớ nhanh" (cuối bài):**
   - Khai báo ngay đầu/cuối file Markdown → hiển thị thành 2 card đặc trưng giúp người bận rộn chỉ cần đọc đầu & cuối bài là nắm được 80%.
4. **Quy trình đánh số (ví dụ "4 bước gửi file", "Công thức 4 phần", "3 quy tắc vàng"):**
   - Hiển thị các vòng tròn số (`1`, `2`, `3`, `4`) nối liền nhau bằng đường kẻ dọc gọn gàng, nhìn là làm theo được từng bước.
5. **Bảng so sánh thông minh trên điện thoại:**
   - Các bảng 2 cột đối chiếu (*Làm tốt / Không làm được*, *Lỗi hay gặp / Cách xử lý*, *Prompt kém / Prompt tốt*, *ĐƯỢC GỬI / KHÔNG ĐƯỢC GỬI*) có 2 cột màu + biểu tượng tương phản rõ trên máy tính.
   - Trên màn hình điện thoại nhỏ (`< 640px`), tự chuyển thành **thẻ ghép cặp từng dòng** để đọc xuôi từ trên xuống, không phải vuốt ngang.
   - Các bảng rộng nhiều cột (như bảng 6 cột Prompt theo bộ phận) đặt trong khung cuộn ngang riêng kèm chỉ báo vuốt ngang, không bao giờ làm vỡ khung trang.
6. **Khung giữ chỗ `[CHÈN ẢNH: mô tả]` tự nâng cấp thành ảnh thật:**
   - Khi chưa có ảnh trong `public/anh/`, hiển thị khung viền nét đứt nổi bật ghi rõ mô tả cần chụp, tên file gợi ý (ví dụ: `public/anh/muc-2-giao-dien-gemini.png`) và hướng dẫn ngắn cho người quản trị.
   - Ngay khi bạn bỏ đúng file ảnh vào `public/anh/` rồi build lại, website **tự động thay khung giữ chỗ bằng ảnh thật**, có chú thích, tải chậm (*lazy load*) và bấm vào phóng to xem rõ trên điện thoại (Lightbox).
   - Tổng cộng nội dung gốc có **6 vị trí `[CHÈN ẢNH]`** (Mục 2: 1 ảnh, Mục 3: 2 ảnh, Mục 4: 1 ảnh, Mục 5: 1 ảnh, Mục 7: 1 ảnh).
7. **Lộ trình 7 ngày tương tác:**
   - 7 thẻ ngày có ô tick lớn **"Đã làm"**, tự lưu trong trình duyệt (`localStorage`), hiển thị thanh tiến độ **"Bạn đã hoàn thành x/7 ngày"**.
8. **Checklist tự đánh giá 5 ý:**
   - 5 ô tick lớn, lưu trong trình duyệt; khi hoàn thành 5/5 sẽ hiện hộp chúc mừng khích lệ (hiệu ứng nhẹ, tắt tự động nếu điện thoại bật *Giảm chuyển động*).
9. **Câu hỏi thường gặp (FAQ):**
   - 10 câu hỏi dạng đóng/mở (*accordion*) cho gọn màn hình điện thoại, kèm **ô lọc nhanh** gõ không dấu (ví dụ gõ `sai` hoặc `file` lọc ngay câu liên quan).

---

## 6. Trải nghiệm di động, Tìm kiếm, Tiến độ & Chất lượng

- **Mobile-first thực thụ:**
  - Chữ thân bài `16px`, chiều cao dòng `1.7`, mọi nút/ô tick tối thiểu `44×44px`.
  - Thanh đầu trang gọn (Tên cẩm nang + nút Tìm kiếm + nút Sáng/Tối + nút Menu).
  - **Thanh điều hướng cố định gọn ở cạnh dưới điện thoại:** nút **Menu / Mục lục** bên trái + nút **"Mục tiếp theo →"** bên phải, giúp cầm 1 tay đứng ở xưởng vẫn chuyển bài dễ dàng.
  - Mục lục từng trang: bám bên trái/phải ở máy tính; thu gọn dạng bấm mở gọn gàng ở điện thoại (khắc phục hoàn toàn nhược điểm của site mẫu).
- **Tìm kiếm không dấu (100% trên trình duyệt):**
  - Mở bằng nút kính lúp trên mọi trang hoặc bấm phím `/` trên máy tính.
  - Gõ không dấu (`gui file`, `bong keo`, `bao mat`, `excel`) vẫn tìm ra đúng tiêu đề mục + đoạn trích có dấu.
- **Tiến độ đọc & quyền riêng tư:**
  - Thanh tiến độ đọc mảnh chạy trên đầu trang + đánh dấu mục đã đọc lưu cục bộ trong `localStorage` của trình duyệt (không gửi dữ liệu đi đâu, không cookie theo dõi, có dòng giải thích rõ ở chân trang).
- **Chất lượng, SEO nội bộ & In ấn:**
  - Mục tiêu Lighthouse Mobile `>= 90` cả 4 hạng mục (Hiệu năng, Khả năng truy cập, Thực hành tốt, SEO).
  - Thêm thẻ `<meta name="robots" content="noindex, nofollow">` mặc định vì là tài liệu nội bộ.
  - Chế độ in (`@media print`) ẩn thanh menu/tìm kiếm, giữ sạch toàn bộ bảng, hộp cảnh báo và khối prompt để in dán bảng tin xưởng hoặc lưu PDF.

---

## 7. Các điểm cần bạn chốt trước khi sang Bước 2

1. **Nguồn nội dung (`noi-dung-goc/`):** Hiện trong thư mục dự án chỉ có file Word `Cam_Nang_Co_Ban_Gemini_Day_Du_Muc_1_8.docx` (đã có đủ Mục 1 đến Mục 8), chưa có thư mục `noi-dung-goc/`. Bạn muốn tôi tự trích xuất file Word này thành 8 file `noi-dung-goc/muc-1.md` đến `muc-8.md` (giữ nguyên 100% nội dung và giữ nguyên file Word gốc) hay bạn có sẵn thư mục `noi-dung-goc/` ở nơi khác?
2. **Phương án tách Mục 8:** Bạn chọn **Phương án A (Khuyên dùng: `/muc-8/` + `/lo-trinh-7-ngay/` + `/tu-danh-gia/`)** hay **Phương án B (gộp chung trên `/muc-8/`)**?
3. **Phương án màu & font:** Bạn chọn **Phương án 1 (Xanh Xưởng & Hổ Phách + Be Vietnam Pro)** hay **Phương án 2 (Xanh Ngọc Ấm & Gốm Đất + Plus Jakarta Sans)**?
4. **Thông tin đơn vị biên soạn:** Trong file Word ghi `Biên soạn: Team OPEX`. Bạn muốn giữ nguyên dòng này ở chân trang hay sửa/ẩn đi?
5. **Đường dẫn repo GitHub đích** (dùng ở Bước 7): bạn có thể gửi ngay bây giờ hoặc gửi ở Bước 6 trước khi tôi push.
