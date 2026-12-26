export type ActionVariant = 'primary' | 'light' | 'outline' | 'outline-pale';

const BASE_ACTION_CLASSES =
  'group no-underline border rounded-full inline-flex justify-center items-center gap-2.5 min-h-12 px-6 py-2.5 text-sm sm:text-[15px] font-medium tracking-tight whitespace-nowrap w-fit transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-forest focus-visible:outline-offset-2';

export const ACTION_VARIANT_CLASSES: Record<ActionVariant, string> = {
  primary: `${BASE_ACTION_CLASSES} border-forest bg-forest text-linen hover:bg-forest-hover hover:border-forest-hover`,
  light: `${BASE_ACTION_CLASSES} border-linen bg-linen text-forest hover:bg-oat hover:border-oat`,
  outline: `${BASE_ACTION_CLASSES} bg-transparent text-forest border-forest/35 hover:bg-forest/[0.05] hover:border-forest`,
  'outline-pale': `${BASE_ACTION_CLASSES} bg-transparent text-linen border-linen/50 hover:bg-linen/12 hover:border-linen`,
};
