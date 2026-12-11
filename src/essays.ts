import { getCollection } from 'astro:content';

// Drafts show while you work locally (npm run dev) and are left out of the published site.
export async function getEssays() {
  const all = await getCollection('essays', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// 8/1/25, as on the old site's list
export const shortDate = (d: Date) =>
  `${d.getUTCMonth() + 1}/${d.getUTCDate()}/${String(d.getUTCFullYear()).slice(2)}`;

// Aug 1, 2025, for the top of an essay
export const longDate = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
