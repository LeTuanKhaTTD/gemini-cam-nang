export interface NavItem {
  num?: string;
  slug: string;
  href: string;
  title: string;
  shortDesc: string;
}

export const MUC_LIST: NavItem[] = [
  {
    num: '01',
    slug: 'muc-1',
    href: '/muc-1/',
    title: 'Gemini là gì?',
    shortDesc: 'Làm được gì, không làm được gì & khác gì Google Search',
  },
  {
    num: '02',
    slug: 'muc-2',
    href: '/muc-2/',
    title: 'Bắt đầu trong 5 phút',
    shortDesc: 'Cách vào, nhận biết 5 nút chính & gửi câu đầu tiên',
  },
  {
    num: '03',
    slug: 'muc-3',
    href: '/muc-3/',
    title: 'Gửi file và công việc cho Gemini',
    shortDesc: 'Quy trình 4 bước, 3 ví dụ nhà máy & xử lý lỗi hay gặp',
  },
  {
    num: '04',
    slug: 'muc-4',
    href: '/muc-4/',
    title: 'Gemini giúp được gì trong công việc?',
    shortDesc: '9 việc làm tốt hàng ngày & 5 tính năng nâng cao',
  },
  {
    num: '05',
    slug: 'muc-5',
    href: '/muc-5/',
    title: 'Viết prompt dễ như giao việc',
    shortDesc: 'Công thức 4 phần, 5 mẹo dễ nhớ & mẫu prompt trống',
  },
  {
    num: '06',
    slug: 'muc-6',
    href: '/muc-6/',
    title: '10 prompt dùng chung cho mọi bộ phận',
    shortDesc: 'Sao chép và dùng ngay cho công việc hàng ngày',
  },
  {
    num: '07',
    slug: 'muc-7',
    href: '/muc-7/',
    title: 'Dùng an toàn (3 quy tắc)',
    shortDesc: 'Bảng dữ liệu cấm gửi & cách che thông tin trong 30 giây',
  },
  {
    num: '08',
    slug: 'muc-8',
    href: '/muc-8/',
    title: 'Hỏi nhanh đáp gọn (10 FAQ)',
    shortDesc: 'Tự xử lý 10 tình huống hay gặp khi dùng Gemini',
  },
];

export const EXTRA_PAGES: NavItem[] = [
  {
    slug: 'lo-trinh-7-ngay',
    href: '/lo-trinh-7-ngay/',
    title: 'Lộ trình 7 ngày (10 phút/ngày)',
    shortDesc: 'Thực hành từng việc nhỏ, tick tiến độ mỗi ngày',
  },
  {
    slug: 'tu-danh-gia',
    href: '/tu-danh-gia/',
    title: 'Checklist tự kiểm tra (5 ý)',
    shortDesc: 'Tự đánh giá mức độ sẵn sàng dùng Gemini',
  },
  {
    slug: 'bo-phan',
    href: '/bo-phan/',
    title: 'Prompt theo bộ phận',
    shortDesc: 'Thư viện mở rộng theo Tổ Cắt, May, QC, Kho, Văn phòng...',
  },
  {
    slug: 'chinh-sach-ai',
    href: '/chinh-sach-ai/',
    title: 'Chính sách AI công ty',
    shortDesc: 'Quy định sử dụng AI nội bộ (bổ sung sau)',
  },
];

export const READING_FLOW: { href: string; title: string; slug: string }[] = [
  ...MUC_LIST.map((m) => ({ href: m.href, title: `Mục ${Number(m.num)}: ${m.title}`, slug: m.slug })),
  { href: '/lo-trinh-7-ngay/', title: 'Lộ trình 7 ngày', slug: 'lo-trinh-7-ngay' },
  { href: '/tu-danh-gia/', title: 'Checklist tự kiểm tra', slug: 'tu-danh-gia' },
];
