import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getUpdates } from '../../lib/posts';
import { postTypes } from '../../data/postTypes';

// Feed of all published updates. Useful later for auto-posting to Google Business and social media.
export async function GET(context: APIContext) {
  const posts = await getUpdates();
  return rss({
    title: 'OnTime Typing Services: Daily updates',
    description: 'UAE visa and government news, FAQs and service guides from OnTime Typing Services, Sharjah.',
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/updates/${p.id}/`,
      categories: [postTypes[p.data.type].label],
    })),
  });
}
