import {
  ArrowRight,
  BatteryCharging,
  Brain,
  Dumbbell,
  Heart,
  Moon,
  Move,
  PersonStanding,
  Star,
  UsersRound,
  Wind,
  Accessibility,
  type LucideIcon,
} from 'lucide-react';

export function BrandMark({
  className = '',
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <img
      src={inverted ? '/assets/brand/logo-light.png' : '/assets/brand/logo.png'}
      alt=""
      width={32}
      height={29}
      className={`${className || 'block size-7 shrink-0'} object-contain`}
    />
  );
}

export function ArrowRightIcon({ className = '' }: { className?: string }) {
  return <ArrowRight aria-hidden="true" className={className || 'block size-5'} strokeWidth={1.5} />;
}

export function StarIcon({ className = 'size-4.5' }: { className?: string }) {
  return <Star aria-hidden="true" className={className} fill="currentColor" strokeWidth={1.5} />;
}

export type IconName =
  | 'stress' | 'hips' | 'energy' | 'posture' | 'sleep' | 'breath'
  | 'strength' | 'mind' | 'mobility' | 'community' | 'confidence';

const FEATURE_ICONS: Record<IconName, LucideIcon> = {
  stress: Wind,
  hips: Accessibility,
  energy: BatteryCharging,
  posture: PersonStanding,
  sleep: Moon,
  breath: Wind,
  strength: Dumbbell,
  mind: Brain,
  mobility: Move,
  community: UsersRound,
  confidence: Heart,
};

export function FeatureIcon({ name }: { name: IconName }) {
  const Icon = FEATURE_ICONS[name];
  return <Icon aria-hidden="true" className="block size-6" strokeWidth={1.5} />;
}
