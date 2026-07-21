export const SITE_URL = 'https://insights.wraptron.com';
export const SITE_TITLE = 'Wraptron Insights — Ideas to life';
export const SITE_DESCRIPTION =
  'Practical product and engineering insights from Wraptron. Book a discovery call to turn your idea into shipped software.';
export const TITLE_TEMPLATE = '%s | Wraptron Insights';

export const ORGANIZATION = {
  name: 'Wraptron Apptech LLP',
  url: 'https://wraptron.com',
  email: 'hello@wraptron.com',
  telephone: '+91-9094779005',
} as const;

export const NAV_PRIMARY = [
  { href: '/', label: 'Home' },
  { href: '/insights', label: 'Insights' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

export const BOOK_HREF = '/book';
export const BOOK_LABEL = 'Book Appointment';

export const POSTS_PER_PAGE = 6;
