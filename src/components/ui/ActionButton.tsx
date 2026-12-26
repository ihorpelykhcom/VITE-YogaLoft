import type { ButtonHTMLAttributes } from 'react';
import { ACTION_VARIANT_CLASSES, type ActionVariant } from './actionVariants';
import { ArrowRightIcon } from './Icons';
import { Button as ShadcnButton } from './button';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ActionVariant;
  withArrow?: boolean;
  className?: string;
}

export function Button({
  variant = 'primary',
  withArrow = false,
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <ShadcnButton
      type={type}
      variant="ghost"
      className={`${ACTION_VARIANT_CLASSES[variant]} ${className}`.trim()}
      {...rest}
    >
      <span>{children}</span>
      {withArrow && (
        <ArrowRightIcon className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
      )}
    </ShadcnButton>
  );
}
