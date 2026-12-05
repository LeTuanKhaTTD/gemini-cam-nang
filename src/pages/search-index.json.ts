import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getActiveDepartments } from '../lib/bo-phan';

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
