import rss from '@astrojs/rss';
import { getUpdates, postSlug } from './posts';
import { getPostTypes } from '../data/postTypes';
import { lp, type Lang } from '../i18n';

const feedText = {
  en: {
    title: 'OnTime Typing Services: Daily updates',
    description: 'UAE visa and government news, FAQs and service guides from OnTime Typing Services, Sharjah.',
  },
  ar: {
    title: 'أون تايم لخدمات الطباعة: المستجدات اليومية',
    description: 'أخبار التأشيرات والخدمات الحكومية في الإمارات، وأسئلة وأجوبة، وأدلة الخدمات من أون تايم لخدمات الطباعة، الشارقة.',
  },
};

// Feed of all published updates in one language. Useful later for auto-posting to Google Business and social media.
export async function updatesFeed(lang: Lang, site: URL) {
  const posts = await getUpdates({ lang });
  const types = getPostTypes(lang);
  return rss({
    ...feedText[lang],
    site,
    customData: `<language>${lang === 'ar' ? 'ar-AE' : 'en-AE'}</language>`,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: lp(lang, `/updates/${postSlug(p)}/`),
      categories: [types[p.data.type].label],
    })),
  });
}
