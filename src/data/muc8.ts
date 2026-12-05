export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface DayTask {
  day: number;
  task: string;
  relatedHref: string;
  relatedLabel: string;
}

export const MUC8_FAQ: FaqItem[] = [
  {
    id: 1,
    question: 'Gemini trả lời sai thì sao?',
    answer:
      'Nhắn thẳng chỗ sai để nó sửa lại. Nếu vẫn sai, mở cuộc trò chuyện mới và gửi thông tin rõ hơn.',
  },
  {
    id: 2,
    question: 'Tải file lên nhưng Gemini báo không đọc được?',
    answer:
      'Kiểm tra file có cài mật khẩu không. Nếu là PowerPoint hoặc file lỗi định dạng, hãy lưu thành PDF rồi gửi lại.',
  },
  {
    id: 3,
    question: 'Câu trả lời quá dài, đọc mệt mắt?',
    answer: 'Nhắn ngay bên dưới: "Tóm tắt lại thật ngắn trong 5 gạch đầu dòng."',
  },
  {
    id: 4,
    question: 'Tắt máy hay thoát app có bị mất cuộc trò chuyện cũ không?',
    answer:
      'Không mất, Gemini tự lưu ở mục Lịch sử (trừ khi bạn tự xóa hoặc dùng chế độ không lưu lịch sử).',
  },
  {
    id: 5,
    question: 'Gemini trả lời lạc đề, cứ nhớ nhầm việc lúc nãy?',
    answer: 'Bấm nút Cuộc trò chuyện mới để bắt đầu trang trắng cho việc mới.',
  },
  {
    id: 6,
    question: 'Dùng trên điện thoại và máy tính có thấy bài cũ của nhau không?',
    answer:
      'Có, chỉ cần bạn đăng nhập cùng một tài khoản Gmail hoặc tài khoản công ty.',
  },
  {
    id: 7,
    question: 'Chụp ảnh chữ viết tay nhưng Gemini đọc sai chữ?',
    answer:
      'Chụp lại nơi đủ sáng, để máy thẳng góc từ trên xuống và tránh bị bóng tay che chữ.',
  },
  {
    id: 8,
    question: 'Bản miễn phí có dùng đủ cho công việc hàng ngày không?',
    answer:
      'Đủ cho đa số việc cơ bản (tóm tắt, viết email, dịch). Giới hạn lượt dùng hay dung lượng file có thể khác tùy gói và thay đổi theo thời gian.',
  },
  {
    id: 9,
    question: 'Màn hình của tôi không có nút giống hình hướng dẫn?',
    answer:
      'Giao diện thay đổi theo bản cập nhật và gói tài khoản. Hãy tìm biểu tượng tương tự (dấu +, kẹp giấy, hình micro).',
  },
  {
    id: 10,
    question: 'Gemini viết xong, gửi thẳng cho sếp luôn được không?',
    answer:
      '❌ Không nên. Hãy đọc lại 1 lượt, kiểm tra số liệu và chỉnh văn phong cho giống cách bạn hay nói.',
  },
];

export const ROADMAP_7_DAYS: DayTask[] = [
  {
    day: 1,
    task: 'Mở Gemini, đăng nhập và nhờ viết 1 thông báo nhắc vệ sinh cuối ca.',
    relatedHref: '/muc-2/',
    relatedLabel: 'Xem lại Mục 2',
  },
  {
    day: 2,
    task: 'Bấm nút Micro, nói thử 1 câu hỏi về 5S hoặc cách sắp xếp kho gọn gàng.',
    relatedHref: '/muc-2/',
    relatedLabel: 'Xem nút Micro (Mục 2)',
  },
  {
    day: 3,
    task: 'Gửi 1 file Word/PDF (đã che thông tin mật) nhờ tóm tắt thành 5 ý chính.',
    relatedHref: '/muc-3/',
    relatedLabel: 'Cách gửi file (Mục 3)',
  },
  {
    day: 4,
    task: 'Chụp ảnh 1 trang sổ ghi chú công việc, nhờ gõ lại thành bảng rõ ràng.',
    relatedHref: '/muc-3/',
    relatedLabel: 'Ví dụ chụp sổ (Mục 3)',
  },
  {
    day: 5,
    task: 'Gửi 1 bảng Excel mẫu (đã xóa đơn giá) nhờ viết công thức tính tổng sản lượng.',
    relatedHref: '/muc-7/',
    relatedLabel: 'Cách che Excel (Mục 7)',
  },
  {
    day: 6,
    task: 'Dùng công thức 4 phần (Mục 5) để soạn 1 email hoặc biên bản họp thực tế.',
    relatedHref: '/muc-5/',
    relatedLabel: 'Công thức 4 phần (Mục 5)',
  },
  {
    day: 7,
    task: 'Chọn 1 câu trả lời chưa ưng, tập nhắn sửa qua 2–3 lượt cho đến khi hài lòng.',
    relatedHref: '/muc-6/',
    relatedLabel: '10 prompt mẫu (Mục 6)',
  },
];

export const SELF_CHECK_ITEMS: string[] = [
  'Tôi tự mở được Gemini và nhớ bấm Cuộc trò chuyện mới khi sang việc khác.',
  'Tôi biết tải file hoặc ảnh lên kèm câu yêu cầu rõ ràng.',
  'Tôi biết viết câu lệnh đủ 4 phần (Vai trò – Việc – Thông tin – Kết quả).',
  'Tôi luôn che tên khách hàng, giá thành và thông tin cá nhân trước khi gửi.',
  'Tôi luôn kiểm tra lại số liệu và nội dung trước khi gửi cho đồng nghiệp hoặc sếp.',
];

export const MUC8_SUMMARY = [
  {
    icon: 'check' as const,
    text: 'Không cần học thuộc lòng, cứ mở ra làm thử mỗi ngày 10 phút là quen tay.',
  },
  {
    icon: 'tip' as const,
    text: 'Gặp lỗi hay câu trả lời chưa đúng ý, cứ nhắn góp ý trực tiếp cho Gemini sửa.',
  },
  {
    icon: 'check' as const,
    text: 'Hoàn thành đủ 5 ô tự kiểm tra là bạn đã sẵn sàng dùng AI vào công việc hàng ngày.',
  },
];
