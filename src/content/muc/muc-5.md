---
muc: 5
slug: muc-5
title: 'Mục 5: Viết prompt dễ như giao việc'
shortTitle: 'Viết prompt dễ như giao việc'
shortDesc: 'Công thức 4 phần, 5 mẹo dễ nhớ & mẫu prompt trống'
readTime: '3 phút đọc'
banSeLamDuoc: 'Tự viết câu lệnh rõ ràng để Gemini làm đúng ý ngay từ lần đầu.'
nhoNhanh:
  - icon: check
    text: 'Nhớ 4 phần: Vai trò – Việc cần làm – Thông tin/File – Kết quả mong muốn.'
  - icon: tip
    text: 'Chưa ưng ý thì nhắn sửa tiếp bên dưới, không cần xóa làm lại.'
  - icon: warn
    text: 'Nói càng cụ thể, kết quả càng sát thực tế nhà máy.'
---

**Prompt (câu lệnh)** là lời giao việc bạn gõ cho Gemini.

## 1. Công thức 4 phần

1. **VAI TRÒ:** Muốn Gemini đóng vai ai? *(VD: Nhân viên QC, tổ trưởng chuyền may).*
2. **VIỆC CẦN LÀM:** Giao rõ hành động cụ thể. *(VD: Tóm tắt, dịch, viết thông báo).*
3. **THÔNG TIN / FILE:** Dữ liệu, bối cảnh hoặc file gửi kèm.
4. **KẾT QUẢ MONG MUỐN:** Dài bao nhiêu, trình bày kiểu bảng hay gạch đầu dòng?

## 2. So sánh Prompt kém và Prompt tốt

| ❌ Prompt kém (chung chung) | ✅ Prompt tốt (đủ 4 phần) |
| --- | --- |
| Tóm tắt file này giúp tôi. | Đóng vai trợ lý sản xuất. Xem file báo cáo ngày, tóm tắt sản lượng 3 chuyền may trong 5 gạch đầu dòng. |
| Viết thông báo đổi mã hàng. | Đóng vai quản đốc. Viết thông báo ngắn 4 dòng nhắc tổ cắt chuẩn bị dao chặt cho mã hàng mới ngày mai, giọng rõ ràng. |
| Tìm lý do giày bong keo. | Đóng vai kỹ thuật viên QC. Dựa vào bảng lỗi đính kèm, dùng 5 Why (hỏi 5 lần Tại sao) nêu 3 nguyên nhân chính gây bong keo đế. |
| Dịch giúp tôi đoạn này. | Đóng vai phiên dịch ngành giày. Dịch bảng thông số mũi giày dưới đây sang tiếng Việt đơn giản để công nhân tổ may dễ hiểu. |
| Chỉ tôi làm Excel kho. | Tôi làm kho vật tư. File đính kèm có cột Mã đế và Số lượng. Viết công thức Excel tính tổng đế tồn kho theo từng mã. |

## 3. 5 mẹo viết prompt cực dễ

> 💡 **Ghi nhớ nhanh 5 mẹo khi giao việc cho Gemini:**
>
> - **Nói rõ như giao việc cho người mới:** Đừng viết cụt lủn, thiếu đầu thiếu đuôi.
> - **Cho ví dụ mẫu:** Gửi kèm 1 báo cáo cũ để Gemini viết đúng kiểu công ty hay dùng.
> - **Chia nhỏ việc lớn:** Làm từng bước một thay vì bắt làm 5 việc cùng lúc.
> - **Bảo Gemini hỏi lại:** Thêm câu "Nếu thiếu thông tin, hãy hỏi tôi trước khi làm."
> - **Chỉnh qua nhiều lượt:** Chưa ưng thì nhắn tiếp "Viết ngắn lại" hoặc "Đổi giọng nhẹ nhàng hơn".

## 4. Mẫu prompt trống (sao chép rồi điền vào ô [ ])

```prompt
Hãy đóng vai [Vai trò, VD: nhân viên QC / tổ trưởng chuyền lắp ráp].
Tôi cần bạn [Việc cần làm, VD: tóm tắt / viết thông báo / lập bảng].
Thông tin đầu vào: [Dán nội dung hoặc ghi "xem file đính kèm"].
Kết quả mong muốn: Trình bày dạng [bảng / gạch đầu dòng / email], dài khoảng [số dòng], giọng văn [dễ hiểu / lịch sự].
Nếu thiếu thông tin gì, hãy hỏi lại tôi trước khi làm.
```

[CHÈN ẢNH: Ví dụ thực tế điền vào mẫu prompt trống trên màn hình Gemini]
