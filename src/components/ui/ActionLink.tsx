import { Link } from 'react-router-dom';
import { ACTION_VARIANT_CLASSES, type ActionVariant } from './actionVariants';
import { ArrowRightIcon } from './Icons';

interface ActionLinkProps {
  to: string;
  children: React.ReactNode;
  variant?: ActionVariant;
  className?: string;
  onClick?: () => void;
}

export function ActionLink({
  to,
  children,
  variant = 'primary',
  className = '',
  onClick,
}: ActionLinkProps) {
  const showArrow = variant === 'primary' || variant === 'light';

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`${ACTION_VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRightIcon className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
      )}
    </Link>
  );
}
