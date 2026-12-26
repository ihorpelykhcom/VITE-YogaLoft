import { FeatureIcon, type IconName } from './Icons';

interface FeaturePillProps {
  icon: IconName;
  text: string;
  darkIcon?: boolean;
  className?: string;
}

export function FeaturePill({
  icon,
  text,
  darkIcon = false,
  className = '',
}: FeaturePillProps) {
  return (
    <div
      className={`flex items-start gap-4 p-5 sm:p-6 ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className={`shrink-0 grid place-items-center size-10 rounded-full ${
          darkIcon
            ? 'bg-forest text-linen'
            : 'bg-sand border border-border text-terracotta'
        }`}
      >
        <FeatureIcon name={icon} />
      </span>
      <p className="m-0 pt-1 text-sm sm:text-base leading-relaxed text-forest">
        {text}
      </p>
    </div>
  );
}
