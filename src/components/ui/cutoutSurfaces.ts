export type CutoutSurface = 'linen' | 'sand' | 'white';

export const CUTOUT_SURFACES: Record<
  CutoutSurface,
  { bg: string; fill: string }
> = {
  linen: { bg: 'bg-linen', fill: '#faf8f5' },
  sand: { bg: 'bg-sand', fill: '#f3efe9' },
  white: { bg: 'bg-white', fill: '#ffffff' },
};
