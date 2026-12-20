import type { Lang } from '../i18n';

export const postTypes = {
  'daily-brief': {
    label: 'Daily Brief',
    plural: 'Daily Briefs',
    blurb: 'Today’s UAE visa and government news in short, and what it means for you.',
  },
  faq: {
    label: 'FAQ of the day',
    plural: 'FAQs',
    blurb: 'One real question from our counter, answered simply.',
  },
  'service-guide': {
    label: 'Service guide',
    plural: 'Service guides',
    blurb: 'Step-by-step checklists: documents, steps and timing.',
  },
} as const;

export type PostType = keyof typeof postTypes;
type TypeText = { label: string; plural: string; blurb: string };

export const postTypesAr: Record<PostType, TypeText> = {
  'daily-brief': {
    label: 'الموجز اليومي',
    plural: 'الموجز اليومي',
    blurb: 'أخبار التأشيرات والخدمات الحكومية في الإمارات اليوم باختصار، وما تعنيه لك.',
  },
  faq: {
    label: 'سؤال اليوم',
    plural: 'أسئلة وأجوبة',
    blurb: 'سؤال حقيقي من زبائننا، بإجابة بسيطة.',
  },
  'service-guide': {
    label: 'دليل الخدمة',
    plural: 'أدلة الخدمات',
    blurb: 'قوائم خطوة بخطوة: المستندات والخطوات والمدة.',
  },
};

export const getPostTypes = (lang: Lang): Record<PostType, TypeText> => (lang === 'ar' ? postTypesAr : postTypes);
