import type { HourRow } from '../types/content';

export const CONTACT_EMAIL = 'hello@yogaloft.studio';
export const CONTACT_PHONE_DISPLAY = '(03) 9417 0432';
export const CONTACT_PHONE_TEL = '+61394170432';
export const STUDIO_ADDRESS = 'вул. Ґертруд, 41, Фіцрой VIC 3065';
export const STUDIO_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=41+Gertrude+Street+Fitzroy+VIC+3065';

export const STUDIO_HOURS: HourRow[] = [
  { label: 'Понеділок – П’ятниця', value: '6:00 – 21:00' },
  { label: 'Субота', value: '7:00 – 17:00' },
  { label: 'Неділя', value: '7:00 – 17:00' },
];

export const STUDIO_HOURS_SUMMARY = 'Пн–Пт 6:00–21:00\nСб–Нд 7:00–17:00';
