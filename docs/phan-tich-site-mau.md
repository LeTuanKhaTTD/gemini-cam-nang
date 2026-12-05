# Phân tích site tham chiếu

- **Trang phân tích:** `https://repcamp-abm.sayhiai.workers.dev/ngay-2/` cùng các trang lân cận (`/`, `/ngay-1/`)
- **Mục đích:** Học hỏi bố cục, trải nghiệm đọc, nhịp trình bày và phong cách thị giác; **không** sao chép nội dung, logo, hình ảnh, thương hiệu hay mã nguồn.
- **Thư mục ảnh chụp đối chiếu:** `docs/tham-chieu/` (chụp thực tế ở 3 kích thước: `1440×900`, `390×844`, `375×812`).

---

## 1. Bố cục tổng thể (Layout)

| Khu vực | Máy tính (`1440×900`) | Điện thoại (`390×844` & `375×812`) |
|---|---|---|
| **Header toàn trang** | Không có thanh menu ngang cố định ở trên cùng (không logo, không ô tìm kiếm, không nút đổi sáng/tối). | Tương tự — không có thanh cố định. |
| **Mục lục (TOC)** | Cột bên trái rộng `232px`, bám cố định khi cuộn (`position: sticky`, `top: 20px`), nền kính mờ nhẹ (`rgba(10,10,12,0.6)` + `backdrop-filter: blur(16px)`). Tự động sáng mục đang đọc (*scroll-spy*). | Chuyển thành hộp tĩnh nằm **phía trên cùng** trước cả tiêu đề bài (`position: static`), các link dàn ngang `flex-wrap`. |
| **Vùng nội dung chính** | Khung ngoài `.wrap` rộng tối đa `1200px`, căn giữa; lưới 2 cột `232px + 1fr`, khoảng cách cột `56px`. Vùng bài viết rộng ~`880px`, riêng đoạn văn giới hạn `max-width: 70ch` để không quá dài mắt. | Xếp thành 1 cột duy nhất, lề hai bên `16px`. Khoảng cách giữa các phần lớn là `56px` (máy tính là `80px`). |
| **Trang chủ (`/`)** | Khung căn giữa `max-width: 980px`, gồm tiêu đề lớn, 1 đoạn mô tả ngắn và lưới thẻ bài (`grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr))`). | Xếp thẻ dọc gọn gàng. |
| **Footer (chân trang)** | Không có thẻ `<footer>`. | Không có thẻ `<footer>`. |

![Trang chủ máy tính 1440px](tham-chieu/desktop-1440-trang-chu.png)
![Trang ngày 2 đầu trang máy tính 1440px](tham-chieu/desktop-1440-ngay-2-dau-trang.png)

---

## 2. Cách trình bày một bài viết

Mỗi trang bài (`/ngay-1/`, `/ngay-2/`) dùng chung cấu trúc rõ ràng, đi từ tổng quan xuống thực hành:

1. **Phần mở đầu (`<header class="top">`):**
   - Nhãn phụ nhỏ in hoa font chữ đều (*eyebrow*) phía trên tiêu đề.
   - Tiêu đề `<h1>` nổi bật, phần nhấn dùng chữ chuyển sắc.
   - Đoạn dẫn ngắn (`.lead`) giải thích cách đọc trang.
   - Khối thông điệp tóm gọn 1 câu (`.take`) có vạch dọc màu chủ đạo bên trái — đọc phát hiểu ngay tinh thần cả bài.
2. **Thẻ mở đầu nhóm nội dung (`.session`):** Chia bài dài thành các khối lớn (Sáng / Chiều) có khung viền nhẹ tạo điểm nghỉ mắt.
3. **Các khối nội dung đặc biệt:**
   - **Hộp Gợi ý áp dụng (`.apply`):** Nền phủ màu nhấn rất nhẹ (`rgba(94,106,210,0.06)`), viền mỏng sáng nhẹ, tiêu đề nhỏ in hoa ở trên + danh sách gạch đầu dòng ngắn.
   - **Khối câu lệnh mẫu (`.prompt` & `.car`):** Có thanh tiêu đề riêng, nút **"Sao chép"** nổi bật màu chủ đạo (bấm xong đổi thành **"Đã sao chép"**), phần nội dung đặt trong nền tối sâu `#0F0F12` tách biệt hẳn với thân bài. Với cụm nhiều mẫu, dùng thanh tab dạng viên thuốc (*pill*) + vuốt ngang (*scroll-snap*).
   - **Bảng thông tin (`.tbl`):** Bo góc `16px`, bọc trong khung có `overflow-x: auto` để không làm vỡ khung trang; hàng tiêu đề dùng chữ in hoa nhỏ, hàng cách nhau bằng đường kẻ mờ `1px`.
   - **Thẻ ảnh & phóng to (Lightbox):** Ảnh đặt trong thẻ có chú thích bên dưới; bấm vào mở hộp thoại `<dialog>` xem toàn màn hình kèm nút `Trước` / `Sau` / `Đóng`.
   - **Checklist hành động (`.todo`):** Đặt ở cuối bài; mỗi ý là một thẻ bo góc `12px` chứa ô tick checkbox dễ bấm.
4. **Phần kết & chuyển trang:** Site mẫu **không có** phần tóm tắt cuối bài và **không có** nút Trước / Sau hay nút quay về Trang chủ.

![Bảng và thẻ nội dung 1440px](tham-chieu/desktop-1440-ngay-2-bang-va-slide.png)
![Khối câu lệnh mẫu có nút sao chép 1440px](tham-chieu/desktop-1440-ngay-2-hop-prompt.png)
![Checklist cuối trang 1440px](tham-chieu/desktop-1440-ngay-2-checklist-cuoi.png)

---

## 3. Phong cách thị giác (Visual Style)

Site mẫu theo phong cách tối giản, sắc nét kiểu ứng dụng hiện đại (*Linear-style*), **chỉ có duy nhất 1 chế độ tối (Dark Mode)**:

- **Bảng màu thực tế (đo từ CSS):**
  - Nền sâu / nền trang: `#020203`, `#050506`, `#0a0a0c` (phủ lớp chuyển sắc nhẹ + lưới 64×64px rất mờ `opacity: 0.02`)
  - Nền thẻ / bề mặt nổi: `rgba(255,255,255,0.05)` → hover `rgba(255,255,255,0.08)`
  - Nền khối prompt (`<pre>`): `#0F0F12`
  - Màu chủ đạo (*Accent*): `#5E6AD2` (tím chàm), sáng hơn `#6872D9`, chữ nhấn `#9AA2F5`
  - Màu chữ chính: `#EDEDEF`; chữ đoạn văn: `#c9ccd3`; chữ phụ: `#8A8F98`
  - Màu viền: `rgba(255,255,255,0.06)` (mặc định), `rgba(255,255,255,0.10)` (hover), `rgba(94,106,210,0.30)` (viền hộp nhấn)
- **Font chữ (tải từ Google Fonts):**
  - Thân bài & tiêu đề: `Inter` (`400`, `500`, `600`)
  - Nhãn phụ / tiêu đề bảng / khối prompt: `JetBrains Mono` (`400`, `500`)
- **Cỡ chữ & độ thoáng:**
  - Thân bài `body`: `16px`, chiều cao dòng `line-height: 1.7`
  - `h1`: `clamp(36px, 6vw, 72px)`, `line-height: 1.04`
  - `h2`: `clamp(26px, 3.6vw, 38px)`, `line-height: 1.1`
  - `h3`: `clamp(22px, 2.6vw, 28px)`, `line-height: 1.2`
  - Khối prompt `<pre>`: `13.5px`, `line-height: 1.7`; Bảng: `14.5px`; Mục lục: `14px`; Nhãn phụ: `11px–12px`
- **Bo góc, đổ bóng, icon & kiểu card:**
  - Bo góc: `16px` cho thẻ lớn (TOC, bảng, hộp prompt, hộp gọi ý), `12px` cho từng dòng checklist, `8px` cho nút bấm và link mục lục, `999px` cho thẻ pill.
  - Đổ bóng: Kết hợp viền sáng cực mảnh `0 0 0 1px rgba(255,255,255,0.06)` với bóng mềm sâu `0 2px 20px rgba(0,0,0,0.4)`.
  - Icon: Không dùng bộ icon nặng; giữ giao diện sạch bằng typography và khoảng trống (chỉ dùng `‹` `›` cho nút trượt).

---

## 4. Điều hướng giữa các bài & tiến độ

- Trang chủ `/` liệt kê 2 thẻ bài dẫn tới `/ngay-1/` và `/ngay-2/`.
- Trong mỗi trang bài chỉ có mục lục nhảy trong cùng trang (`#id`), **không có** thanh điều hướng liên trang (không quay về trang chủ, không chuyển bài Trước / Sau).
- **Không có** thanh tiến độ đọc bài hay lưu trạng thái mục đã đọc; chỉ có *scroll-spy* làm sáng mục đang xem trên máy tính và ô checkbox cuối bài.

---

## 5. Hành vi trên điện thoại (`375px` & `390px`) và máy tính (`1440px`)

| Hạng mục | Máy tính `1440px` | Điện thoại `390px` & `375px` |
|---|---|---|
| Màn hình đầu tiên (*Above the fold*) | Nhìn thấy ngay tiêu đề lớn, thông điệp chính và mục lục bên trái rất cân đối. | **Hộp mục lục chiếm gần trọn nửa màn hình đầu (~396px ở 375px)**, đẩy tiêu đề bài xuống tuốt phía dưới. |
| Khối câu lệnh mẫu | Rộng rãi, dễ đọc, nút `Sao chép` nằm gọn góc phải. | Ở `375px`, chừa lề 2 bên `54px` cho mũi tên trượt khiến phần chữ câu lệnh bị bóp hẹp chỉ còn ~`220px`, xuống dòng nhiều. |
| Bảng nhiều cột | Hiển thị trọn vẹn 3 cột rõ ràng. | Bảng giữ `min-width: 520px`, không vỡ trang nhưng cột 3 bị khuất, phải vuốt ngang mới đọc được. |
| Điều hướng khi cuộn sâu | Mục lục bám theo bên trái nên nhảy mục rất tiện. | Không có menu cố định — cuộn sâu xuống giữa bài là mất hoàn toàn điều hướng. |

![Đầu trang mobile 375px](tham-chieu/mobile-375-ngay-2-dau-trang.png)
![Khối prompt mobile 375px](tham-chieu/mobile-375-ngay-2-hop-prompt.png)
![Bảng mobile 390px](tham-chieu/mobile-390-ngay-2-bang.png)
![Cuối trang mobile 390px](tham-chieu/mobile-390-ngay-2-cuoi-trang.png)

---

## 6. Tổng kết: Điểm mạnh nên học & Điểm yếu cần tránh

### Điểm mạnh nên học cho Cẩm nang Gemini
1. **Nhẹ, sạch, ít rác thị giác:** Không phụ thuộc thư viện nặng; bố cục rộng thoáng (`line-height: 1.7`, độ rộng dòng `~70ch`), khoảng nghỉ rõ giữa các phần.
2. **Hệ phân cấp chữ rõ ràng:** Nhãn nhỏ phía trên tiêu đề (*eyebrow*), khối tóm tắt nổi bật đầu bài (rất hợp để biến thành thẻ **"Bạn sẽ làm được"**), bảng kẻ mảnh sạch sẽ.
3. **Thẻ câu lệnh mẫu ưu tiên thao tác:** Tách rõ nền khối prompt với nền bài, nút **"Sao chép"** nổi bật và đổi trạng thái ngay khi bấm.
4. **Ảnh bấm phóng to (Lightbox) & Checklist dạng thẻ:** Dễ thao tác bằng ngón tay hơn ô checkbox nhỏ li ti.

### Điểm yếu cần tránh (đặc biệt cho công nhân dùng điện thoại ở xưởng)
1. **Không để mục lục đẩy tiêu đề xuống dưới ở điện thoại:** Phải thu gọn mục lục thành hộp bấm mở (*collapsible*) hoặc thanh điều hướng gọn ở dưới/trên màn hình.
2. **Không chỉ làm mỗi Chế độ Tối:** Nhân viên xưởng đọc dưới ánh đèn nhà xưởng hoặc ngoài sáng cần **Chế độ Sáng làm mặc định** (tương phản cao, ấm mắt) + nút chuyển **Chế độ Tối** lấy cảm hứng sắc nét của site mẫu.
3. **Không thiếu điều hướng liên trang:** Bắt buộc có header gọn (Trang chủ, Tìm kiếm, Sáng/Tối, Menu), nút **Trước / Sau**, và **thanh cố định gọn dưới đáy điện thoại** (Menu + Mục tiếp theo).
4. **Không bóp hẹp khối prompt trên 375px:** Khối prompt phải chiếm trọn chiều ngang thẻ (padding `14–16px`), nút Sao chép to tối thiểu `44×44px` dễ bấm bằng một ngón cái.
5. **Không bắt người dùng điện thoại vuốt ngang với bảng 2 cột so sánh:** Các bảng 2 cột (*Làm tốt / Không làm được*, *Prompt kém / Prompt tốt*, *Được gửi / Không được gửi*) nên tự chuyển thành dạng thẻ đôi gọn gàng trên màn hình nhỏ `< 640px`.
6. **Không tải font từ Google Fonts bên ngoài:** Tự lưu font ngay trong dự án để mở nhanh khi mạng 4G ở xưởng yếu và không phụ thuộc dịch vụ ngoài.
