import type { NavLink, SocialLink } from '../types/content';

export const NAV_LINKS: NavLink[] = [
  { label: 'Про нас', to: '/about', match: '/about' },
  { label: 'Заняття', to: '/classes', match: '/classes' },
  { label: 'Розклад', to: '/classes#schedule', match: '' },
  { label: 'Ціни', to: '/classes#pricing', match: '' },
  { label: 'Журнал', to: '/journal', match: '/journal' },
];

export const FOOTER_EXPLORE_LINKS: NavLink[] = [
  { label: 'Про нас', to: '/about' },
  { label: 'Заняття', to: '/classes' },
  { label: 'Розклад', to: '/classes#schedule' },
  { label: 'Ціни', to: '/classes#pricing' },
];

export const FOOTER_STUDIO_LINKS: NavLink[] = [
  { label: 'Наша історія', to: '/about#story' },
  { label: 'Наші викладачі', to: '/about#teachers' },
  { label: 'Журнал', to: '/journal' },
  { label: 'Часті запитання', to: '/#faq' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Instagram', href: 'https://instagram.com', glyph: 'instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/', glyph: 'facebook' },
  { label: 'TikTok', href: 'https://tiktok.com', glyph: 'tiktok' },
  { label: 'WhatsApp', href: 'https://web.whatsapp.com/', glyph: 'whatsapp' },
];
