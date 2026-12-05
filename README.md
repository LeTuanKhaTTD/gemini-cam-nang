# Cẩm nang Cơ bản Sử dụng Gemini

Website tài liệu đào tạo nội bộ dành cho toàn thể nhân viên nhà máy sản xuất giày (cả xưởng sản xuất và khối văn phòng) — thiết kế ưu tiên điện thoại, mở nhanh trên mạng 4G yếu, bấm một lần là sao chép được câu lệnh (prompt) mẫu.

- **Biên soạn nội dung:** Team OPEX
- **Công nghệ:** [Astro](https://astro.build/) (web tĩnh, không phụ thuộc dịch vụ bên ngoài, font chữ tiếng Việt `Be Vietnam Pro` và `JetBrains Mono` tự lưu trong dự án, không cookie theo dõi).

---

## 1. Cách chạy thử trên máy tính

Yêu cầu máy tính đã cài **Node.js (từ bản 18 trở lên)**.

Mở cửa sổ dòng lệnh (Terminal / PowerShell) ngay trong thư mục dự án và chạy lần lượt:

```bash
# Cài các gói cần thiết (chỉ cần chạy 1 lần đầu)
npm install

# Chạy thử chế độ sửa trực tiếp (sửa file .md là web tự cập nhật)
npm run dev
```

Sau đó mở trình duyệt vào địa chỉ `http://localhost:4321/`.

Khi muốn xuất bản thành thư mục web tĩnh (`dist/`) để kiểm tra giống hệt bản đưa lên mạng:

```bash
npm run build
npm run preview
```

---

## 2. Cách sửa nội dung (không cần biết lập trình)

- **Thư mục `noi-dung-goc/`** chứa 8 file bản gốc để đối chiếu — **không cần sửa ở đây**.
- Toàn bộ nội dung hiển thị trên website nằm ở:
  - **Mục 1 đến Mục 7:** `src/content/muc/muc-1.md` → `src/content/muc/muc-7.md`
  - **Mục 8 (10 câu hỏi thường gặp, Lộ trình 7 ngày, Checklist 5 ý):** `src/data/muc8.ts`
  - **Trang Chính sách AI của công ty:** `src/pages/chinh-sach-ai.astro`

### Mẹo viết Markdown để web tự trang trí đẹp
- **Tạo khung Prompt mẫu có nút Sao chép:** Bọc câu lệnh trong 3 dấu nháy ngược với chữ `prompt`:
  ````markdown
  ```prompt
  Hãy đóng vai [Vai trò]. Tóm tắt file đính kèm trong 5 gạch đầu dòng.
  ```
  ````
  *(Các chữ đặt trong ngoặc vuông `[...]` sẽ tự động được tô màu nổi để người đọc biết chỗ cần tự điền).*
- **Tạo hộp nổi bật:**
  - Dòng bắt đầu bằng `💡` → tự hiện thành hộp **Mẹo** màu xanh dịu.
  - Dòng bắt đầu bằng `⚠️` → tự hiện thành hộp **Lưu ý** màu vàng (nếu có từ khóa bảo mật/cấm/cảnh báo sẽ tự chuyển sang hộp **CẢNH BÁO BẢO MẬT** màu đỏ nổi bật).
- **Bảng 2 cột so sánh:** Chỉ cần đặt biểu tượng `✅` và `❌` ở 2 tiêu đề cột — trên điện thoại nhỏ bảng sẽ tự động chuyển thành thẻ đôi rất dễ đọc.

---

## 3. Cách thêm Prompt theo bộ phận (menu tự cập nhật)

Khu vực `/bo-phan/` tự động đọc mọi file `.md` nằm trong thư mục `src/content/bo-phan/` (trừ các file bắt đầu bằng dấu gạch dưới `_`).

1. Mở thư mục `src/content/bo-phan/`.
2. Sao chép file mẫu `_mau-bo-phan.md` và đổi tên **không có dấu gạch dưới ở đầu**, ví dụ:
   - `to-may.md`
   - `to-cat.md`
   - `qc.md`
   - `kho-vat-tu.md`
3. Mở file mới bằng Notepad hoặc VS Code, điền tên bộ phận và bảng 6 cột theo đúng khung sẵn có (`Bộ phận | Công việc thường gặp | Prompt mẫu | File gửi kèm | Kết quả mong đợi | Lưu ý kiểm tra`).
4. Lưu file và chạy `npm run build` (hoặc đẩy lên GitHub để Cloudflare tự build) — **trang bộ phận mới và mục trong menu sẽ tự động xuất hiện**.

---

## 4. Cách thay khung giữ chỗ bằng ảnh chụp màn hình thật

Website có sẵn 6 vị trí đánh dấu `[CHÈN ẢNH: ...]`. Khi chưa có ảnh, trang hiển thị khung viền nét đứt ghi rõ mô tả ảnh cần chụp và tên file gợi ý.

Để thay bằng ảnh thật:
1. Chụp màn hình Gemini (nhớ che tên khách hàng, mã giày mới và thông tin cá nhân).
2. Chép file ảnh vào thư mục **`public/anh/`** và đặt đúng tên gợi ý hiển thị trên khung (hỗ trợ `.png`, `.jpg`, `.jpeg`, `.webp`):
   - Mục 2: `muc-2-man-hinh-chinh-gemini.png`
   - Mục 3 (ảnh 1): `muc-3-nut-tai-file-gemini.png`
   - Mục 3 (ảnh 2): `muc-3-vi-du-gui-file-ket-qua.png`
   - Mục 4: `muc-4-tinh-nang-nang-cao.png`
   - Mục 5: `muc-5-vi-du-dien-prompt-trong.png`
   - Mục 7: `muc-7-so-sanh-che-thong-tin-excel.png`
3. Chạy lại `npm run build` (hoặc đẩy lên GitHub) — khung giữ chỗ sẽ **tự động biến thành ảnh thật**, có chú thích, tự tải chậm và bấm vào sẽ phóng to.

---

## 5. Cách đổi màu sắc hoặc logo công ty

- **Đổi màu sắc:** Mở `src/styles/tokens.css`, sửa mã màu ở `--primary` (màu chủ đạo chế độ Sáng) và trong khối `[data-theme='dark']` (chế độ Tối).
- **Đổi logo / biểu tượng tab trình duyệt:** Thay file `public/favicon.svg` (biểu tượng vuông nhỏ) và `public/og-image.svg` (ảnh hiện khi gửi link qua Zalo/Teams).

---

## 6. Cách đưa website lên mạng bằng Cloudflare

Dự án đã cấu hình sẵn file `wrangler.jsonc` cho **Cloudflare Workers (Static Assets)** và cũng tương thích hoàn toàn với **Cloudflare Pages**.

### Cách 1: Tự động cập nhật mỗi khi đẩy code lên GitHub (Khuyên dùng)
1. Đăng nhập trang quản trị [dash.cloudflare.com](https://dash.cloudflare.com/).
2. Vào mục **Workers & Pages** → chọn **Create** → chọn kết nối **GitHub** và chọn kho lưu trữ (*repository*) chứa dự án này.
3. Điền thông số build:
   - **Build command (Lệnh build):** `npm run build`
   - **Build output directory / Assets directory (Thư mục xuất):** `dist`
4. Bấm **Deploy**. Từ lần sau, mỗi khi bạn sửa file `.md` và đẩy lên GitHub, website sẽ tự cập nhật sau khoảng 1 phút.

### Cách 2: Đẩy trực tiếp từ máy tính bằng Wrangler
```bash
npm run build
npx wrangler deploy
```

> **Lưu ý bảo mật nội bộ:** Website đã gắn sẵn thẻ `noindex, nofollow` để Google không lập chỉ mục. Để giới hạn chỉ nhân viên công ty mới xem được, bạn có thể bật **Cloudflare Access** (Zero Trust) bảo vệ đường dẫn website bằng email công ty hoặc mã OTP gửi về email nội bộ.
