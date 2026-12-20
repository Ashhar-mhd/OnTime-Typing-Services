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
