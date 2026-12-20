import settings from '../data/settings.json';
import { shop, lp, type Lang } from '../i18n';

const dayCode: Record<string, string> = {
  Monday: 'Mo', Tuesday: 'Tu', Wednesday: 'We', Thursday: 'Th', Friday: 'Fr', Saturday: 'Sa', Sunday: 'Su',
};

export const waLink = (text = 'Hello OnTime, I need help with ') =>
  `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(text)}`;

export const telLink = `tel:${settings.phone.replace(/\s/g, '')}`;

export const fmtTime = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`;
};

export function localBusinessSchema(site: URL, lang: Lang = 'en') {
  const s = shop[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': new URL('/#business', site).href,
    name: s.name,
    alternateName: ['OnTime Typing Services', 'On Time Typing Center', shop.ar.name],
    slogan: s.slogan,
    url: new URL(lp(lang, '/'), site).href,
    logo: new URL('/brand/ontime-logo-color.svg', site).href,
    image: new URL('/brand/og-default.png', site).href,
    telephone: settings.phone,
    email: settings.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.area,
      addressLocality: s.city,
      addressRegion: 'Sharjah',
      addressCountry: 'AE',
    },
    geo: { '@type': 'GeoCoordinates', latitude: settings.latitude, longitude: settings.longitude },
    hasMap: settings.mapsLink,
    openingHoursSpecification: settings.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${h.day}`,
      opens: h.open,
      closes: h.close,
    })),
    openingHours: settings.hours.map((h) => `${dayCode[h.day]} ${h.open}-${h.close}`),
    sameAs: [settings.facebook, settings.instagram].filter(Boolean),
    areaServed: ['Sharjah', 'Dubai', 'Ajman', 'United Arab Emirates'],
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function breadcrumbSchema(site: URL, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: new URL(it.path, site).href,
    })),
  };
}
