import { CUTOUT_SURFACES, type CutoutSurface } from './cutoutSurfaces';

interface CutoutFilletProps {
  /** Which corner of the cutout panel this fillet is tucked into. */
  variant: 'tl-inner' | 'bl-inner';
  surface: CutoutSurface;
  size?: number;
  className?: string;
}

/**
 * Pure concave SVG corner fillet with seamless fill matching the parent section.
 * Pair with 1px overlap positioning (e.g. `left-[calc(100%-1px)]`) so zero subpixel seams appear.
 */
export function CutoutFillet({
  variant,
  surface,
  size = 24,
  className = '',
}: CutoutFilletProps) {
  const { fill } = CUTOUT_SURFACES[surface];
  const d =
    variant === 'tl-inner'
      ? `M0 0 H${size} A${size} ${size} 0 0 0 0 ${size} Z`
      : `M0 0 A${size} ${size} 0 0 0 ${size} ${size} H0 Z`;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={`pointer-events-none block shrink-0 ${className}`}
    >
      <path d={d} fill={fill} />
    </svg>
  );
}
