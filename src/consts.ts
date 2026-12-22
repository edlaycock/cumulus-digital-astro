// Single source of truth for business details used across the site.

export const SITE_NAME = 'Cumulus Digital';
export const SITE_TAGLINE = "It's about making ideas happen.";
export const SITE_URL = 'https://cumulusdigital.co.uk';

export const EMAIL = 'info@cumulusdigital.co.uk';
export const PHONE_DISPLAY = '020 8050 4754';
export const PHONE_TEL = '+442080504754';

// Area only. The business is run from a home address, so the street and
// postcode are never published (Ed, 15 Dec 2026), in schema or page text.
export const ADDRESS = {
  locality: 'Hersham, Walton-on-Thames',
  region: 'Surrey',
};

// Schema, footer and llms-full.txt read these facts. public/llms.txt is
// hand-maintained and must be kept in step.
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const FOUNDING_YEAR = '2015';
export const AREAS_SERVED = ['Walton-on-Thames', 'Hersham', 'Weybridge', 'Esher', 'Surrey', 'London'];
// Web design first, always (Ed, 22 Dec 2026).
export const SERVICES = [
  {
    name: 'Web Design',
    path: '/services/web-design/',
    description:
      'Bespoke, conversion-focused website design for businesses in Surrey and the South East.',
  },
  {
    name: 'Web Development',
    path: '/services/web-development/',
    description:
      'Hand-built, fast, accessible websites and web applications developed in Surrey.',
  },
  {
    name: 'Branding',
    path: '/services/#branding',
    description:
      'Full brand identity — logo, colour, type, tone — built to reflect who you are and win the customers you want.',
  },
  {
    name: 'SEO',
    path: '/services/seo/',
    description:
      'Local, technical and content search engine optimisation for Surrey businesses.',
  },
  {
    name: 'AI SEO & AEO',
    path: '/services/ai-seo/',
    description:
      'Getting businesses recommended by ChatGPT, Gemini and Perplexity and cited in Google’s AI Overviews.',
  },
  {
    name: 'Google Ads',
    path: '/services/google-ads/',
    description:
      'Search, Shopping, Performance Max and remarketing campaign management for Surrey businesses.',
  },
  {
    name: 'AI for Business',
    path: '/services/ai-automation/',
    description:
      'Practical AI for small firms: setting up everyday AI tools and building bespoke AI automation systems for quoting, enquiries, scheduling and invoice chasing.',
  },
  {
    name: 'Strategy & Consulting',
    path: '/services/#strategy',
    description:
      'Digital advisory for CEOs and business owners navigating transformation — clear direction, practical steps.',
  },
];
export const OPENING_HOURS = {
  days: 'Monday to Friday',
  opens: '09:00',
  closes: '17:30',
  display: '9:00am to 5:30pm',
};
export const BUSINESS_DESCRIPTION =
  'Cumulus Digital is a website design company based in Hersham, Walton-on-Thames, Surrey, ' +
  'serving businesses in Weybridge, Esher, across Surrey and in London. Services: web design, ' +
  'web development, branding, SEO, AI SEO & AEO, Google Ads, AI for Business, and strategy & consulting.';

export const COMPANY_LEGAL_NAME = 'Cumulus Digital Limited';
export const COMPANY_NUMBER = '09893216';

// The agency's social profiles. Used in the footer and as the schema
// sameAs entity links.
export const FACEBOOK_URL = 'https://www.facebook.com/997169053672137';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/cumulus-digital-limited/';

// Formspree endpoint. Client-visible by design (the browser posts to it),
// so it lives here; PUBLIC_FORM_ENDPOINT still overrides it if ever needed.
export const FORM_ENDPOINT = import.meta.env.PUBLIC_FORM_ENDPOINT ?? 'https://formspree.io/f/mwlkajrw';

// Cloudflare Turnstile site key (public). Formspree checks the token server-side.
// Empty until the widget exists, and while empty the contact form shows no widget.
export const TURNSTILE_SITE_KEY = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? '';

// Google Analytics 4 measurement ID. Client-visible by design, so it lives
// here; PUBLIC_GA_ID still overrides it. Loaded only after the visitor
// accepts analytics in the cookie banner.
export const GA_ID = import.meta.env.PUBLIC_GA_ID ?? 'G-BV4JL0GNK6';

// Public link to the Google Business Profile reviews. Shown under the review
// carousel only when at least one review is marked `source: 'google'`.
export const GOOGLE_REVIEWS_URL =
  import.meta.env.PUBLIC_GOOGLE_REVIEWS_URL ??
  'https://www.google.com/maps/place/?q=place_id:ChIJo4xDhGt1dkgRaus8MDLaj5M';

export const NAV_LINKS = [
  {
    href: '/services/',
    label: 'Services',
    // dedicated service pages — surfaced in a dropdown under Services
    children: [
      { href: '/services/', label: 'All services' },
      { href: '/services/web-design/', label: 'Web Design' },
      { href: '/services/web-development/', label: 'Web Development' },
      { href: '/services/seo/', label: 'SEO' },
      { href: '/services/ai-seo/', label: 'AI SEO & AEO' },
      { href: '/services/google-ads/', label: 'Google Ads' },
      { href: '/services/ai-automation/', label: 'AI for Business' },
      { href: '/ai-visibility-audit/', label: 'Free AI visibility check' },
    ],
  },
  {
    href: '/sectors/',
    label: 'Sectors',
    children: [
      { href: '/sectors/', label: 'All sectors' },
      { href: '/services/travel-industry/', label: 'Travel Industry' },
      { href: '/services/trades/', label: 'Trades & Construction' },
    ],
  },
  { href: '/work/', label: 'Our Work' },
  { href: '/about/', label: 'About' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact/', label: 'Contact' },
];
