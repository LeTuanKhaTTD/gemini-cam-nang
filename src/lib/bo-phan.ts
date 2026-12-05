import { getCollection } from 'astro:content';

export async function getActiveDepartments() {
  const all = await getCollection('boPhan');
  return all
    .filter((entry) => !entry.id.startsWith('_'))
    .sort((a, b) => (a.data.order ?? 100) - (b.data.order ?? 100));
}
