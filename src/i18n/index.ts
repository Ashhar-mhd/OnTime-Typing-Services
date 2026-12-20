// Two languages: English at /, Arabic at /ar/.
// Every page and every post must exist in both languages.

export type Lang = 'en' | 'ar';
export const langs: Lang[] = ['en', 'ar'];

export const getLang = (url: URL): Lang => (url.pathname === '/ar' || url.pathname.startsWith('/ar/') ? 'ar' : 'en');

/** Path for a language: lp('ar', '/services/') -> '/ar/services/'. */
export const lp = (lang: Lang, path: string) => (lang === 'ar' ? `/ar${path}` : path);

/** The same page in the other language. */
export const swapPath = (path: string, to: Lang) => {
  const base = path.replace(/^\/ar(?=\/|$)/, '') || '/';
  return lp(to, base);
};

export const dirOf = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');

export const fmtDate = (d: Date, lang: Lang, month: 'short' | 'long' = 'short') =>
  d.toLocaleDateString(lang === 'ar' ? 'ar-AE' : 'en-GB', {
    day: 'numeric',
    month,
    year: 'numeric',
    timeZone: 'Asia/Dubai',
    numberingSystem: 'latn',
  });

// Shop details that change by language. Phone, email and links stay in settings.json.
export const shop = {
  en: {
    name: 'On Time Typing Services',
    slogan: 'Your Time Matters To Us',
    address: 'Al Qasimia, Sharjah, United Arab Emirates',
    area: 'Al Qasimia',
    city: 'Sharjah',
  },
  ar: {
    name: 'أون تايم لخدمات الطباعة',
    slogan: 'وقتك يهمّنا',
    address: 'القاسمية، الشارقة، الإمارات العربية المتحدة',
    area: 'القاسمية',
    city: 'الشارقة',
  },
};

// Words used across the site.
export const ui = {
  en: {
    skip: 'Skip to content',
    home: 'Home',
    services: 'Services',
    updates: 'Updates',
    about: 'About',
    faq: 'FAQ',
    navFaq: 'FAQ',
    contact: 'Contact',
    whatsappUs: 'WhatsApp us',
    callNow: 'Call now',
    callUs: 'Call us',
    chatWa: 'Chat on WhatsApp',
    switchLabel: 'عربي',
    switchAria: 'اقرأ هذه الصفحة بالعربية',
    learnMore: 'Learn more',
    arrow: '→',
    pinned: 'Pinned',
    all: 'All',
    filterUpdates: 'Filter updates',
    ctaTitle: 'Send your documents on WhatsApp',
    ctaText: 'We check them for free and tell you exactly what is needed before you visit.',
    waHello: 'Hello OnTime, I need help with ',
    popular: 'Popular services',
    allServices: 'All services',
    openingHours: 'Opening hours',
    footerAbout: (area: string, city: string) =>
      `Visa, Emirates ID, attestation, PRO and government typing services in ${area}, ${city}.`,
    rights: 'All rights reserved.',
    designedBy: 'Website designed by',
    privacy: 'Privacy',
    terms: 'Terms',
    to: 'to',
    days: {
      Monday: 'Monday',
      Tuesday: 'Tuesday',
      Wednesday: 'Wednesday',
      Thursday: 'Thursday',
      Friday: 'Friday',
      Saturday: 'Saturday',
      Sunday: 'Sunday',
    } as Record<string, string>,
    am: 'AM',
    pm: 'PM',
    logoAlt: 'On Time Typing Services',
    homeAria: 'On Time Typing Services, home',
    mapTitle: 'On Time Typing Services on Google Maps',
    getDirections: 'Get directions',
    feedTitle: 'OnTime updates',
  },
  ar: {
    skip: 'انتقل إلى المحتوى',
    home: 'الرئيسية',
    services: 'الخدمات',
    updates: 'المستجدات',
    about: 'من نحن',
    faq: 'الأسئلة الشائعة',
    navFaq: 'الأسئلة',
    contact: 'اتصل بنا',
    whatsappUs: 'راسلنا واتساب',
    callNow: 'اتصل الآن',
    callUs: 'اتصل بنا',
    chatWa: 'تواصل عبر واتساب',
    switchLabel: 'EN',
    switchAria: 'Read this page in English',
    learnMore: 'اعرف المزيد',
    arrow: '←',
    pinned: 'مثبّت',
    all: 'الكل',
    filterUpdates: 'تصفية المستجدات',
    ctaTitle: 'أرسل مستنداتك عبر واتساب',
    ctaText: 'نراجعها مجانًا ونخبرك بالضبط بما تحتاجه قبل زيارتك.',
    waHello: 'مرحبًا أون تايم، أحتاج مساعدة في ',
    popular: 'الخدمات الأكثر طلبًا',
    allServices: 'جميع الخدمات',
    openingHours: 'ساعات العمل',
    footerAbout: (area: string, city: string) =>
      `خدمات التأشيرات والهوية الإماراتية والتصديق وخدمات المندوب والطباعة الحكومية في ${area}، ${city}.`,
    rights: 'جميع الحقوق محفوظة.',
    designedBy: 'تصميم الموقع',
    privacy: 'الخصوصية',
    terms: 'الشروط',
    to: 'إلى',
    days: {
      Monday: 'الاثنين',
      Tuesday: 'الثلاثاء',
      Wednesday: 'الأربعاء',
      Thursday: 'الخميس',
      Friday: 'الجمعة',
      Saturday: 'السبت',
      Sunday: 'الأحد',
    } as Record<string, string>,
    am: 'صباحًا',
    pm: 'مساءً',
    logoAlt: 'أون تايم لخدمات الطباعة',
    homeAria: 'أون تايم لخدمات الطباعة، الصفحة الرئيسية',
    mapTitle: 'أون تايم لخدمات الطباعة على خرائط جوجل',
    getDirections: 'احصل على الاتجاهات',
    feedTitle: 'مستجدات أون تايم',
  },
};

/** Short time: "9 AM" / "9 صباحًا". */
export const shortTime = (t: string, lang: Lang) => {
  const [h, m] = t.split(':').map(Number);
  const h12 = h % 12 || 12;
  const u = ui[lang];
  return `${h12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h >= 12 ? u.pm : u.am}`;
};
