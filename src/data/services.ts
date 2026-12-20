// Service pages. Each entry becomes /services/<slug>/.
// Keep facts general: rules and fees change often, so pages point people to WhatsApp for current details.
// Every service also needs its Arabic text in services-ar.ts.
import { servicesAr, groupsAr } from './services-ar';
import type { Lang } from '../i18n';

export type Service = {
  slug: string;
  name: string;
  group: 'visa' | 'id' | 'documents' | 'business' | 'travel';
  icon: string;
  short: string;
  intro: string;
  who: string[];
  documents: string[];
  steps: string[];
  timing: string;
  faqs: { q: string; a: string }[];
  keywords: string;
};

export const groups: Record<Service['group'], string> = {
  visa: 'Visa services',
  id: 'Emirates ID and medical',
  documents: 'Documents',
  business: 'Business services',
  travel: 'Travel',
};

export const services: Service[] = [
  {
    slug: 'family-visa',
    name: 'Family visa',
    group: 'visa',
    icon: 'family',
    short: 'Sponsor your spouse, children or parents to live with you in the UAE.',
    intro:
      'We prepare and submit your family residence visa from start to finish: entry permit, change of status, medical test, Emirates ID and residence. You bring the documents, we handle the typing, the forms and the follow-up.',
    who: [
      'UAE residents who want to sponsor a husband or wife, children or parents',
      'Sponsors who meet the minimum salary set by ICP (commonly AED 4,000, or AED 3,000 with accommodation)',
      'Families renewing or cancelling an existing family visa',
    ],
    documents: [
      'Sponsor passport, residence visa and Emirates ID copies',
      'Passport copies and white-background photos of each family member',
      'Attested marriage certificate (for spouse)',
      'Attested birth certificates (for children)',
      'Salary certificate or employment contract',
      'Tenancy contract in the sponsor’s name',
      'Health insurance where required',
    ],
    steps: [
      'Send us your documents on WhatsApp so we can check them first',
      'We type and submit the entry permit application',
      'Family member enters the UAE, or we change status if they are already here',
      'Medical fitness test and Emirates ID biometrics',
      'Residence visa issued and linked to the Emirates ID',
    ],
    timing: 'Usually 1 to 3 weeks, depending on approvals and the medical test.',
    faqs: [
      {
        q: 'Can I sponsor my parents?',
        a: 'Yes, if you meet the higher income and accommodation rules for parent sponsorship. Send us your salary details and we will tell you if you qualify.',
      },
      {
        q: 'Do my certificates need attestation?',
        a: 'Yes. Marriage and birth certificates issued outside the UAE need attestation in the home country and by the UAE Ministry of Foreign Affairs. We can arrange this for you.',
      },
    ],
    keywords: 'family visa Sharjah, sponsor wife visa UAE, family residence visa',
  },
  {
    slug: 'tourist-visa',
    name: 'Tourist visa',
    group: 'visa',
    icon: 'plane',
    short: '30 and 60 day visit visas for family and friends, single or multiple entry.',
    intro:
      'Bring family and friends to the UAE on a tourist or visit visa. We check eligibility, apply for the right visa type and send you the approved visa by WhatsApp or email.',
    who: [
      'Visitors coming for a holiday or to see family',
      'Residents inviting relatives or friends',
      'Visitors who need an extension while inside the UAE',
    ],
    documents: [
      'Clear passport copy (valid for at least 6 months)',
      'Passport-size photo with white background',
      'Return ticket or travel plan, if requested',
      'Hotel booking or host details, if requested',
    ],
    steps: [
      'Send the passport copy and photo on WhatsApp',
      'We confirm the right visa (30 or 60 days, single or multiple entry)',
      'We apply and track the application',
      'You receive the e-visa ready to print or show at the airport',
    ],
    timing: 'Often 2 to 5 working days. Urgent options may be available.',
    faqs: [
      {
        q: 'Can a tourist visa be extended?',
        a: 'Many visit visas can be extended once from inside the UAE. Message us before the visa expires so we can check the options and avoid overstay fines.',
      },
      {
        q: 'Do some nationalities get a visa on arrival?',
        a: 'Yes, some passports get a visa on arrival. Send us the passport nationality and we will confirm what is needed.',
      },
    ],
    keywords: 'tourist visa UAE Sharjah, visit visa 30 days, 60 days visa UAE',
  },
  {
    slug: 'employment-visa',
    name: 'Employment visa',
    group: 'visa',
    icon: 'briefcase',
    short: 'Work permits and residence visas for employees, handled with MOHRE and ICP.',
    intro:
      'For companies and employees: we handle the work permit, entry permit, change of status, medical, Emirates ID and residence. We also handle renewals and cancellations.',
    who: [
      'Companies hiring new staff',
      'Employees whose employer asked them to process their own papers',
      'Renewals, transfers and cancellations',
    ],
    documents: [
      'Employee passport copy and photo',
      'Educational certificate (attested, for skilled jobs)',
      'Signed offer letter or contract',
      'Company trade license and establishment card details',
    ],
    steps: [
      'Work permit application with MOHRE',
      'Entry permit, or change of status inside the UAE',
      'Medical fitness test and Emirates ID biometrics',
      'Labour contract signing',
      'Residence visa issued',
    ],
    timing: 'Usually 1 to 3 weeks from a complete file.',
    faqs: [
      {
        q: 'Who pays for the employment visa?',
        a: 'Under UAE labour law the employer pays the visa costs. We can process it directly for the company.',
      },
      {
        q: 'Can you cancel an employment visa?',
        a: 'Yes. We handle the cancellation with MOHRE and the residence cancellation, so you can move to a new job or leave the UAE cleanly.',
      },
    ],
    keywords: 'employment visa Sharjah, work permit UAE, MOHRE typing',
  },
  {
    slug: 'golden-visa',
    name: 'Golden visa',
    group: 'visa',
    icon: 'star',
    short: '10-year UAE residence for investors, professionals, talents and top students.',
    intro:
      'The UAE Golden Visa gives long-term residence with no sponsor. We check which category fits you, prepare the file and submit it, then manage the medical and Emirates ID.',
    who: [
      'Property investors and business investors',
      'Skilled professionals who meet the salary and degree rules',
      'Entrepreneurs, scientists and people with exceptional talent',
      'Outstanding students and graduates',
    ],
    documents: [
      'Passport copy and photo',
      'Proof for your category, for example title deed, salary certificate and attested degree, or company documents',
      'Current visa and Emirates ID, if you are a resident',
      'Health insurance',
    ],
    steps: [
      'Free eligibility check on WhatsApp',
      'We prepare the documents for your category',
      'Application submitted and tracked',
      'Medical fitness test and Emirates ID',
      '10-year residence issued, with family members added if you wish',
    ],
    timing: 'Varies by category, usually 2 to 6 weeks.',
    faqs: [
      {
        q: 'Can I add my family to my Golden Visa?',
        a: 'Yes. Golden Visa holders can sponsor their spouse and children, and in many cases parents too.',
      },
      {
        q: 'Do I need to stay in the UAE to keep it?',
        a: 'Golden Visa holders can stay outside the UAE for longer periods than standard residents without the visa being cancelled. Ask us for the current rule.',
      },
    ],
    keywords: 'golden visa Sharjah, UAE golden visa application, 10 year visa',
  },
  {
    slug: 'freelancer-visa',
    name: 'Freelancer visa',
    group: 'visa',
    icon: 'laptop',
    short: 'Work for yourself legally with a freelance permit and residence visa.',
    intro:
      'Freelancers can live and work in the UAE without an employer. We help you choose the right freelance permit and handle the visa, medical and Emirates ID.',
    who: [
      'Designers, developers, writers, consultants and other independent workers',
      'Residents switching from a job to freelancing',
    ],
    documents: [
      'Passport copy and photo',
      'CV or portfolio',
      'Educational or professional certificates',
      'No objection letter if you are currently employed and sponsored',
    ],
    steps: [
      'We match you with a suitable freelance permit option',
      'Permit application and approval',
      'Visa, medical test and Emirates ID',
    ],
    timing: 'Usually 2 to 4 weeks.',
    faqs: [
      {
        q: 'Can I sponsor my family on a freelancer visa?',
        a: 'Often yes, if you meet the income rules. We will check your case.',
      },
    ],
    keywords: 'freelance visa Sharjah, freelance permit UAE',
  },
  {
    slug: 'maid-visa',
    name: 'Maid visa',
    group: 'visa',
    icon: 'home',
    short: 'Domestic worker visas for maids, nannies and drivers.',
    intro:
      'We help families sponsor domestic workers: maids, nannies, cooks and drivers. We prepare the application, guide you on the sponsor rules and manage the medical and Emirates ID.',
    who: [
      'UAE residents and nationals hiring a domestic worker',
      'Families renewing or cancelling a domestic worker visa',
    ],
    documents: [
      'Sponsor passport, visa and Emirates ID',
      'Worker passport copy and photo',
      'Salary certificate and tenancy contract of the sponsor',
      'Signed domestic worker contract',
    ],
    steps: [
      'Sponsor eligibility check',
      'Entry permit or change of status',
      'Medical test and Emirates ID',
      'Residence visa issued',
    ],
    timing: 'Usually 1 to 3 weeks.',
    faqs: [
      {
        q: 'Is there a minimum salary to sponsor a maid?',
        a: 'Yes, sponsors must meet income rules set by the authorities. Send us your details and we will confirm.',
      },
    ],
    keywords: 'maid visa Sharjah, domestic worker visa UAE, nanny visa',
  },
  {
    slug: 'investor-visa',
    name: 'Investor visa',
    group: 'visa',
    icon: 'chart',
    short: 'Residence for company owners and partners in the UAE.',
    intro:
      'If you own or are a partner in a UAE company, you can get a partner or investor residence visa. We handle the file with your company documents.',
    who: ['Company owners and partners on a mainland or free zone license'],
    documents: [
      'Passport copy and photo',
      'Trade license and memorandum of association showing your share',
      'Establishment card',
      'Health insurance',
    ],
    steps: [
      'Check of company documents',
      'Entry permit or change of status',
      'Medical test and Emirates ID',
      'Residence visa issued',
    ],
    timing: 'Usually 1 to 3 weeks.',
    faqs: [
      {
        q: 'Can I get an investor visa with a new company?',
        a: 'Yes. Once the trade license and establishment card are ready we can apply. We can also set up the company for you.',
      },
    ],
    keywords: 'investor visa Sharjah, partner visa UAE',
  },
  {
    slug: 'emirates-id',
    name: 'Emirates ID typing',
    group: 'id',
    icon: 'id',
    short: 'New, renewal and replacement Emirates ID applications.',
    intro:
      'Fast typing for new Emirates ID cards, renewals, lost or damaged card replacements and data updates. We book biometrics where needed and track your card until it is ready.',
    who: ['Residents and citizens applying for a new card, renewal or replacement'],
    documents: ['Passport copy', 'Residence visa (for residents)', 'Recent photo', 'Old Emirates ID, if renewing'],
    steps: ['Application typed and submitted', 'Fee payment', 'Biometrics appointment if required', 'Card delivered or collected'],
    timing: 'Usually a few working days after biometrics.',
    faqs: [
      {
        q: 'Is there a fine if my Emirates ID expired?',
        a: 'Late renewal can lead to fines. Renew as soon as possible and message us to check what applies to you.',
      },
    ],
    keywords: 'Emirates ID typing Sharjah, Emirates ID renewal, EID typing Al Qasimia',
  },
  {
    slug: 'medical-typing',
    name: 'Medical typing',
    group: 'id',
    icon: 'medical',
    short: 'Medical fitness test applications for residence visas.',
    intro:
      'Every new residence visa and many renewals need a medical fitness test. We type the application, book the appointment and send you the result when it is ready.',
    who: ['New residents, renewals, domestic workers and employees'],
    documents: ['Passport copy', 'Entry permit or visa copy', 'Photo'],
    steps: ['Application typed', 'Appointment booked at a government medical centre', 'Test done', 'Result sent to you and linked to your visa file'],
    timing: 'Normal and urgent options. Results usually within 1 to 3 days.',
    faqs: [
      { q: 'Do you offer urgent medical?', a: 'Yes, urgent and VIP options are available at many centres. Ask us for today’s options.' },
    ],
    keywords: 'medical typing Sharjah, visa medical test Sharjah',
  },
  {
    slug: 'attestation',
    name: 'Attestation',
    group: 'documents',
    icon: 'stamp',
    short: 'Degree, marriage and birth certificate attestation, including MOFA.',
    intro:
      'Certificates from outside the UAE must be attested before they can be used here. We manage the full chain, including home-country, UAE embassy and UAE Ministry of Foreign Affairs (MOFA) attestation.',
    who: ['Anyone using a foreign certificate for a visa, job, school or court'],
    documents: ['Original certificate', 'Passport copy', 'Any earlier attestation stamps'],
    steps: ['Document check', 'Home-country and embassy attestation, if not done yet', 'MOFA attestation in the UAE', 'Original returned to you'],
    timing: 'MOFA step usually 1 to 3 days. Full chain depends on the country.',
    faqs: [
      { q: 'Which certificates need attestation?', a: 'Educational degrees, marriage and birth certificates, and commercial documents usually need it. Ask us about yours.' },
    ],
    keywords: 'certificate attestation Sharjah, MOFA attestation, degree attestation UAE',
  },
  {
    slug: 'translation',
    name: 'Translation',
    group: 'documents',
    icon: 'translate',
    short: 'Legal translation to and from Arabic by certified translators.',
    intro:
      'Government offices and courts need documents in Arabic. We arrange legal translation by Ministry of Justice certified translators, for certificates, contracts, licenses and more.',
    who: ['Individuals and companies submitting documents to UAE authorities'],
    documents: ['Clear copy or scan of the document', 'Spelling of names as in your passport'],
    steps: ['Send the document on WhatsApp', 'Quote and timing confirmed', 'Certified translation delivered'],
    timing: 'Usually 1 to 2 working days.',
    faqs: [{ q: 'Is the translation accepted by courts?', a: 'Yes, legal translations by certified translators are accepted by UAE courts and government offices.' }],
    keywords: 'legal translation Sharjah, Arabic translation certified UAE',
  },
  {
    slug: 'insurance',
    name: 'Insurance',
    group: 'documents',
    icon: 'shield',
    short: 'Health insurance for visas, plus vehicle and other cover.',
    intro:
      'Get the health insurance you need for your visa, or cover for your car and family. We compare simple plans and issue the policy quickly.',
    who: ['Visa applicants who need health insurance', 'Vehicle owners renewing registration', 'Families and small businesses'],
    documents: ['Passport and visa copy', 'Emirates ID', 'Vehicle registration (for car insurance)'],
    steps: ['Tell us what cover you need', 'We share plan options', 'Policy issued and sent to you'],
    timing: 'Most policies are issued the same day.',
    faqs: [{ q: 'Is health insurance required for a visa?', a: 'It is required for many visa types. We will tell you if your visa needs it.' }],
    keywords: 'visa health insurance Sharjah, car insurance Sharjah',
  },
  {
    slug: 'pro-services',
    name: 'PRO services',
    group: 'business',
    icon: 'building',
    short: 'Government paperwork for companies, handled by experienced PROs.',
    intro:
      'Let us handle your company’s government transactions so you can focus on business: license renewals, establishment cards, labour quotas, staff visas and more.',
    who: ['Small and medium companies in Sharjah and the wider UAE', 'Business owners without an in-house PRO'],
    documents: ['Trade license', 'Establishment card', 'Owner and partner documents'],
    steps: ['We agree what you need done', 'We prepare and submit each transaction', 'You get updates on WhatsApp until it is done'],
    timing: 'Depends on the transaction.',
    faqs: [{ q: 'Do you offer monthly PRO packages?', a: 'Yes, we can manage all your company’s transactions on a monthly basis. Message us for a quote.' }],
    keywords: 'PRO services Sharjah, company PRO UAE, government transactions',
  },
  {
    slug: 'company-setup',
    name: 'Company setup',
    group: 'business',
    icon: 'rocket',
    short: 'Mainland and free zone business setup with license and visas.',
    intro:
      'Start your business in Sharjah or anywhere in the UAE. We help you pick the activity and license type, register the name, get approvals and issue your investor and staff visas.',
    who: ['New business owners', 'Companies opening a branch or changing activity'],
    documents: ['Passport copies of owners', 'Business activity and trade name ideas', 'Office or tenancy details for mainland'],
    steps: ['Free consultation on activity and cost', 'Trade name and initial approval', 'License issued', 'Establishment card and visas'],
    timing: 'Often 1 to 3 weeks for a standard license.',
    faqs: [{ q: 'Mainland or free zone?', a: 'Mainland lets you trade anywhere in the UAE. Free zones can be cheaper and faster. We will compare both for you.' }],
    keywords: 'company setup Sharjah, business setup UAE, trade license Sharjah',
  },
  {
    slug: 'travel-and-tourism',
    name: 'Travel and tourism',
    group: 'travel',
    icon: 'globe',
    short: 'Air tickets, holiday packages and hotel bookings.',
    intro:
      'Book flights, hotels and holiday packages with the same people who handle your visas. One counter for your trip and your paperwork.',
    who: ['Families going home or on holiday', 'Visitors who need a visa and a ticket'],
    documents: ['Passport copy', 'Travel dates'],
    steps: ['Tell us where and when', 'We send options', 'Booking confirmed'],
    timing: 'Same day for most bookings.',
    faqs: [{ q: 'Can you book a ticket and a visa together?', a: 'Yes. We can arrange the visit visa and the ticket in one go.' }],
    keywords: 'air tickets Sharjah, travel agency Al Qasimia',
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

// Services in a language. Arabic text lives in services-ar.ts.

export const getServices = (lang: Lang): Service[] =>
  lang === 'ar'
    ? services.map((s) => {
        const ar = servicesAr[s.slug];
        if (!ar) throw new Error(`Missing Arabic text for service "${s.slug}" in services-ar.ts`);
        return { ...s, ...ar };
      })
    : services;

export const getGroups = (lang: Lang) => (lang === 'ar' ? groupsAr : groups);
