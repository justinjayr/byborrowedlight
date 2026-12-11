import { getCollection } from 'astro:content';

// Drafts show while you work locally (npm run dev) and are left out of the published site.
export async function getEssays() {
  const all = await getCollection('essays', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
