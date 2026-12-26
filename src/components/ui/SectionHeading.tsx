const TITLE_CLASSES = {
  lg: 'm-0 font-serif font-medium text-heading leading-[1.06] tracking-[-0.025em] text-4xl sm:text-5xl lg:text-[3.5rem]',
  md: 'm-0 font-serif font-medium text-heading leading-[1.08] tracking-[-0.02em] text-3xl sm:text-4xl lg:text-[2.75rem]',
};

const DESCRIPTION_CLASSES =
  'm-0 text-base sm:text-lg leading-relaxed text-stone';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  titleSize?: 'lg' | 'md';
  className?: string;
  descriptionClassName?: string;
}

export function SectionHeading({
  title,
  description,
  align = 'left',
  titleSize = 'lg',
  className = '',
  descriptionClassName = '',
}: SectionHeadingProps) {
  const centered = align === 'center';
  const titleMargin = description ? 'mb-4' : 'mb-0';

  return (
    <div
      className={`${centered ? 'text-center mx-auto' : ''} ${className}`.trim()}
    >
      <h2 className={`${TITLE_CLASSES[titleSize]} ${titleMargin}`}>{title}</h2>
      {description && (
        <p
          className={`${DESCRIPTION_CLASSES} ${centered ? 'mx-auto' : ''} ${descriptionClassName}`.trim()}
        >
          {description}
        </p>
      )}
    </div>
  );
}
