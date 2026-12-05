import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getActiveDepartments } from '../lib/bo-phan';
import { MUC8_FAQ, ROADMAP_7_DAYS, SELF_CHECK_ITEMS, MUC8_SUMMARY } from '../data/muc8';

function cleanMarkdown(md: string) {
  return md
    .replace(/```[\s\S]*?```/g, (m) => m.replace(/```[a-z]*/gi, '').trim())
    .replace(/[#>*_`|]/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export const GET: APIRoute = async () => {
  const mucEntries = (await getCollection('muc')).sort((a, b) => a.data.muc - b.data.muc);
  const boPhanEntries = await getActiveDepartments();

  const items = [
    ...mucEntries.map((entry) => ({
      title: entry.data.title,
      href: `/${entry.data.slug}/`,
      snippet: entry.data.banSeLamDuoc,
      content: `${entry.data.title} ${entry.data.shortDesc} ${entry.data.banSeLamDuoc} ${cleanMarkdown(entry.body ?? '')} ${entry.data.nhoNhanh.map((n) => n.text).join(' ')}`,
    })),
    {
      title: 'Mục 8: Hỏi nhanh đáp gọn (10 câu hỏi thường gặp)',
      href: '/muc-8/',
      snippet: 'Tự xử lý 10 tình huống hay gặp khi dùng Gemini (trả lời sai, không đọc được file, lịch sử...).',
      content:
        'Hỏi nhanh đáp gọn FAQ 10 câu hỏi thường gặp ' +
        MUC8_FAQ.map((f) => `${f.question} ${f.answer}`).join(' ') +
        ' ' +
        MUC8_SUMMARY.map((s) => s.text).join(' '),
    },
    {
      title: 'Lộ trình 7 ngày (mỗi ngày 10 phút)',
      href: '/lo-trinh-7-ngay/',
      snippet: '7 việc nhỏ thực hành từng ngày có ô tick Đã làm lưu trên trình duyệt.',
      content:
        'Lộ trình 7 ngày thực hành 10 phút mỗi ngày ' +
        ROADMAP_7_DAYS.map((d) => `Ngày ${d.day} ${d.task}`).join(' '),
    },
    {
      title: 'Checklist tự kiểm tra: Tôi đã biết dùng Gemini chưa?',
      href: '/tu-danh-gia/',
      snippet: '5 tiêu chí tự đánh giá khả năng sử dụng Gemini an toàn và hiệu quả.',
      content: 'Tự kiểm tra tự đánh giá checklist 5 tiêu chí ' + SELF_CHECK_ITEMS.join(' '),
    },
    {
      title: 'Thư viện prompt theo bộ phận',
      href: '/bo-phan/',
      snippet: 'Kho câu lệnh mẫu chuẩn hóa theo từng bộ phận (Tổ Cắt, May, QC, Kho, Văn phòng, IE).',
      content:
        'Thư viện prompt theo bộ phận Tổ Cắt Tổ May QC Kho Văn phòng IE công việc thường gặp file gửi kèm kết quả mong đợi lưu ý kiểm tra',
    },
    {
      title: 'Chính sách AI của công ty',
      href: '/chinh-sach-ai/',
      snippet: 'Quy định sử dụng AI nội bộ công ty (bổ sung sau theo quy định nội bộ).',
      content:
        'Chính sách AI của công ty quy định nội bộ bảo mật dữ liệu bổ sung sau 3 quy tắc vàng',
    },
    ...boPhanEntries.map((dept) => ({
      title: `Prompt bộ phận: ${dept.data.name}`,
      href: `/bo-phan/${dept.id}/`,
      snippet: dept.data.summary,
      content: `${dept.data.name} ${dept.data.summary} ${cleanMarkdown(dept.body ?? '')}`,
    })),
  ];

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
