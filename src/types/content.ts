import type { IconName } from '../components/ui/Icons';

export interface TeacherItem {
  name: string;
  role: string;
  image: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface IconTextItem {
  icon: IconName;
  text: string;
}

export interface MethodStep {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface SlideItem {
  image: string;
  alt: string;
}

export interface Testimonial {
  name: string;
  role: string;
  image: string;
  quote: string;
}

export interface PricingTier {
  name: string;
  subtitle: string;
  price: string;
  unit: string;
  featured?: boolean;
  features: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Principle {
  number: string;
  title: string;
  description: string;
}

export interface Certification {
  title: string;
  detail: string;
}

export interface ValueCard {
  title: string;
  description: string;
}

export interface ClassSectionBlock {
  heading: string;
  body: string;
}

export interface ClassItem {
  slug: string;
  title: string;
  summary: string;
  image: string;
  frequency: string;
  duration: string;
  level: string;
  style: string;
  format: string;
  teacher: TeacherItem;
  sections: ClassSectionBlock[];
  gallery: GalleryImage[];
  relatedSlugs: string[];
}

export interface ScheduleRow {
  day: string;
  classTitle: string;
  slug: string;
  badge: string;
  time: string;
}

export interface JournalBlock {
  type: 'h2' | 'h3' | 'p';
  text: string;
}

export interface JournalPost {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  author: TeacherItem;
  featured?: boolean;
  body: JournalBlock[];
  relatedSlugs: string[];
}

export interface PrivacySection {
  heading: string;
  body: string;
}

export interface NavLink {
  label: string;
  to: string;
  /** Path prefix that marks the link as the current page. Empty string disables matching. */
  match?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  glyph: string;
}

export interface HourRow {
  label: string;
  value: string;
}
