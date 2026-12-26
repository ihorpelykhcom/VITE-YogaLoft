import { Link } from 'react-router-dom';
import type { ClassItem } from '../../types/content';
import { CutoutFillet } from './CutoutCorner';
import { CUTOUT_SURFACES, type CutoutSurface } from './cutoutSurfaces';
import { ArrowRightIcon } from './Icons';

interface ClassCardProps {
  item: ClassItem;
  /** Must match the background of the parent section so the cutout merges seamlessly. */
  surface?: CutoutSurface;
}

export function ClassCard({ item, surface = 'sand' }: ClassCardProps) {
  const { bg } = CUTOUT_SURFACES[surface];

  return (
    <Link
      to={`/classes/${item.slug}`}
      className={`group relative aspect-square sm:aspect-[4/3] overflow-hidden ${bg} block no-underline focus-visible:outline-2 focus-visible:outline-forest focus-visible:outline-offset-4`}
    >
      {/* Only the photo carries the rounded card corners — zero dark background can bleed behind cutouts */}
      <img
        alt={item.title}
        src={`/assets/${item.image}`}
        className="block w-full h-full object-cover rounded-3xl transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        loading="lazy"
      />

      {/* Top-left cutout pill matching parent surface */}
      <div
        className={`absolute -top-px -left-px z-10 ${bg} pr-4 pb-2.5 pt-2.5 pl-3.5 rounded-br-[22px] text-xs font-medium text-forest tabular-nums leading-none`}
      >
        <span>
          {item.frequency} · {item.duration}
        </span>
        <CutoutFillet
          variant="tl-inner"
          surface={surface}
          size={20}
          className="absolute top-0 left-[calc(100%-1px)] size-5"
        />
        <CutoutFillet
          variant="tl-inner"
          surface={surface}
          size={20}
          className="absolute top-[calc(100%-1px)] left-0 size-5"
        />
      </div>

      {/* Bottom-left cutout content panel matching parent surface */}
      <div
        className={`absolute -bottom-px -left-px z-10 ${bg} max-w-[78%] sm:max-w-[72%] pt-4 pr-6 pb-3.5 pl-4 sm:pt-5 sm:pr-7 sm:pb-4 sm:pl-5 rounded-tr-[28px]`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="m-0 font-serif font-medium text-heading leading-[1.05] tracking-tight text-2xl sm:text-3xl lg:text-[2.1rem] mb-1.5 group-hover:text-terracotta transition-colors duration-150">
              {item.title}
            </h3>
            <p className="m-0 text-xs sm:text-sm leading-relaxed text-stone line-clamp-2 max-w-sm">
              {item.summary}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-border-strong text-forest transition-colors duration-150 group-hover:bg-forest group-hover:border-forest group-hover:text-linen"
          >
            <ArrowRightIcon className="size-3.5" />
          </span>
        </div>

        <CutoutFillet
          variant="bl-inner"
          surface={surface}
          size={24}
          className="absolute bottom-[calc(100%-1px)] left-0 size-6"
        />
        <CutoutFillet
          variant="bl-inner"
          surface={surface}
          size={24}
          className="absolute bottom-0 left-[calc(100%-1px)] size-6"
        />
      </div>
    </Link>
  );
}
