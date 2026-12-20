import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

// English posts live in src/content/updates/, Arabic posts in src/content/updates/ar/ with the same file name.
const isAr = (id: string) => id.startsWith('ar/');

/** URL slug of a post, without the ar/ folder. */
export const postSlug = (p: CollectionEntry<'updates'>) => p.id.replace(/^ar\//, '');

// Published posts in one language, newest first. Drafts (draft: true) only show in `npm run dev`.
export async function getUpdates({ pinnedFirst = false, lang = 'en' as Lang } = {}) {
  const all = await getCollection(
    'updates',
    ({ id, data }) => (import.meta.env.DEV || !data.draft) && isAr(id) === (lang === 'ar'),
  );
  return all.sort((a, b) => {
    if (pinnedFirst && a.data.pinned !== b.data.pinned) return a.data.pinned ? -1 : 1;
    return b.data.date.getTime() - a.data.date.getTime();
  });
}

/** Slugs of posts that exist in the other language. */
export async function slugsIn(lang: Lang) {
  return new Set((await getUpdates({ lang })).map(postSlug));
}
