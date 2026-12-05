# Báo cáo Kiểm thử Website Cẩm nang Sử dụng Gemini (Bước 5)

- **Địa chỉ bản chạy thử:** `http://127.0.0.1:4321/`
- **Tổng số trang tĩnh được xuất (`dist/`):** 14 trang (`/` + `/muc-1/` đến `/muc-8/` + `/lo-trinh-7-ngay/` + `/tu-danh-gia/` + `/bo-phan/` + `/chinh-sach-ai/` + `/404.html` + `/search-index.json`)
- **Thư mục ảnh bằng chứng:** `docs/kiem-thu/`

---

## 1. Bảng kết quả kiểm thử tổng hợp

| Hạng mục kiểm thử | Kết quả | Chi tiết đo thực tế |
|---|---|---|
| **Build tĩnh & Link nội bộ** | **ĐẠT** | Build thành công trong ~`1.5s`, **0 lỗi**, **0 cảnh báo**, **0 link/ảnh gãy** trên toàn bộ 14 trang HTML. |
| **Giao diện 375px, 768px, 1440px** | **ĐẠT** | Không tràn ngang ở cả 3 kích thước; bảng so sánh 2 cột tự xếp thành thẻ đôi gọn gàng ở `375px`; mục lục thu gọn không đẩy tiêu đề xuống; nút thanh đáy mobile đã rút gọn rõ chữ `Tiếp: Mục X →`. |
| **Nút Sao chép Prompt mẫu** | **ĐẠT** | Kiểm thử trên `/muc-3/` và `/muc-6/` (cả 1440px & 375px): bấm nút `Sao chép` (`>= 44×44px`) đổi tức thì sang xanh lá **`Đã sao chép ✓`**, các ô `[...]` tô vàng nổi bật. |
| **Tìm kiếm không dấu toàn site** | **ĐẠT** | Mở bằng nút `Tìm nhanh` hoặc phím `/`; gõ không dấu `gui file` và `bong keo` trả đúng kết quả có dấu kèm tiêu đề mục và đoạn trích nội dung. Chỉ mục tĩnh `search-index.json` chỉ nặng `24.4 KB`. |
| **FAQ lọc nhanh (`/muc-8/`)** | **ĐẠT** | 10 câu hỏi dạng accordion đóng/mở; gõ không dấu `file`, `sai` lọc tức thì đúng câu liên quan. |
| **Tiến độ đọc, 7 ngày & Checklist 5 ý** | **ĐẠT** | Tick Ngày 1–3 (`/lo-trinh-7-ngay/`), tick đủ 5/5 (`/tu-danh-gia/`), đánh dấu đã đọc Mục 1 (`/muc-1/`) → **tải lại trang (F5) vẫn giữ nguyên 100%** trong `localStorage`; đạt 5/5 hiện hộp chúc mừng rõ ràng; Trang chủ cập nhật `1/8 mục`. |
| **Chế độ Tối & Chế độ In** | **ĐẠT** | Chuyển chế độ Tối (`data-theme="dark"`) giữ nguyên sau khi tải lại trang; `@media print` ẩn toàn bộ thanh menu/nút bấm/sidebar và giữ sạch bảng + khối prompt nền sáng để in giấy/lưu PDF. |
| **Khu vực Bộ phận, Chính sách AI, 404** | **ĐẠT** | `/bo-phan/` hiển thị khung 6 cột chuẩn + tự cập nhật khi thêm `.md` mới; `/chinh-sach-ai/` nổi bật `[BỔ SUNG SAU]`; trang không tồn tại trả về HTTP 404 thân thiện có nút về Trang chủ. |
| **Khả năng truy cập (WCAG 2.1 AA) & Hiệu năng** | **ĐẠT** | `<html lang="vi">`, `<meta name="robots" content="noindex, nofollow">`, đúng 1 `<h1>`/trang, thứ tự heading chuẩn, 0 nút thiếu nhãn, 0 nút nhỏ hơn `44px` trên 375px, **0 lỗi console**, **0 request ra domain ngoài** (font tự lưu 100%), **0 KB JS framework thừa**, tải trang cục bộ `150–337ms`. |

---

## 2. Rà soát nội dung gốc Bước 3 (liệt kê để bạn xem — KHÔNG tự sửa nội dung)

Trong quá trình đưa toàn bộ 8 mục từ `noi-dung-goc/` vào website, nội dung chữ được **giữ nguyên 100%**. Có 2 điểm nhỏ cần lưu ý nếu sau này Team OPEX muốn chỉnh bản gốc:

1. **Mục 2 (Phần 2 – Nhận biết 5 nút chính):** Cả **"Nút tải file"** (*thường là dấu + hoặc kẹp giấy*) và **"Cuộc trò chuyện mới"** (*thường là "Đoạn chat mới" hoặc dấu +*) đều nhắc tới *"dấu +"*. Với người chưa từng dùng AI, nên chú thích thêm trên ảnh chụp minh họa `[CHÈN ẢNH]` mũi tên chỉ rõ vị trí hai nút này để tránh bấm nhầm.
2. **Mục 6 (Bảng Phần mở rộng – Prompt theo bộ phận):** 3 dòng ví dụ (`VD: Tổ Cắt / May`, `VD: QC / Kho`, `VD: Văn phòng / IE`) đang để trống 5 cột còn lại đúng theo ý đồ chờ bổ sung. Trên website, tôi đã giữ nguyên bảng khung này ở cuối Mục 6 đồng thời gắn nút dẫn trực tiếp sang khu vực riêng `/bo-phan/`.

---

## 3. Danh sách ảnh bằng chứng kiểm thử (`docs/kiem-thu/`)

- `01-trang-chu-1440px.png`, `02-trang-chu-768px.png`, `03-trang-chu-375px.png`
- `04-muc-3-quy-trinh-4-buoc-1440px.png`, `05-muc-3-prompt-va-header-375px.png`, `06-muc-3-bang-the-doi-375px.png`
- `07-muc-6-sao-chep-prompt-1440px.png`, `08-muc-6-sao-chep-prompt-375px.png`, `09-muc-6-che-do-toi-1440px.png`
- `10-muc-7-canh-bao-bao-mat-1440px.png`
- `11-tim-kiem-khong-dau-gui-file.png`, `12-tim-kiem-khong-dau-bong-keo.png`
- `13-muc-8-faq-loc-nhanh.png`, `14-lo-trinh-7-ngay-luu-tien-do.png`, `15-tu-danh-gia-5-tren-5-chuc-mung.png`
- `16-bo-phan-6-cot.png`, `17-chinh-sach-ai.png`, `18-trang-404.png`
