import { getCollection } from 'astro:content';

// Published posts, newest first. Drafts (draft: true) only show in `npm run dev`.
export async function getUpdates({ pinnedFirst = false } = {}) {
  const all = await getCollection('updates', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => {
    if (pinnedFirst && a.data.pinned !== b.data.pinned) return a.data.pinned ? -1 : 1;
    return b.data.date.getTime() - a.data.date.getTime();
  });
}
