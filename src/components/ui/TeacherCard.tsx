import type { TeacherItem } from '../../types/content';
import { CutoutFillet } from './CutoutCorner';
import { CUTOUT_SURFACES, type CutoutSurface } from './cutoutSurfaces';

interface TeacherCardProps {
  teacher: TeacherItem;
  compact?: boolean;
  /** Must match the background of the parent section so the cutout merges seamlessly. */
  surface?: CutoutSurface;
}

export function TeacherCard({
  teacher,
  compact = false,
  surface = 'white',
}: TeacherCardProps) {
  const { bg } = CUTOUT_SURFACES[surface];

  return (
    <article className={`relative aspect-[4/5] overflow-hidden ${bg}`}>
      <img
        alt={`${teacher.name} — ${teacher.role}`}
        src={`/assets/${teacher.image}`}
        className="block w-full h-full object-cover object-top rounded-3xl"
        loading="lazy"
      />

      {/* Bottom-left cutout nameplate matching parent surface */}
      <div
        className={`absolute -bottom-px -left-px z-10 ${bg} max-w-[88%] ${
          compact ? 'pt-3 pr-5 pb-2.5 pl-3.5 rounded-tr-[22px]' : 'pt-3.5 pr-6 pb-3 pl-4 rounded-tr-[24px]'
        }`}
      >
        <h3
          className={`m-0 font-serif font-medium text-heading leading-tight tracking-tight ${
            compact ? 'text-xl sm:text-[1.45rem]' : 'text-2xl sm:text-[1.7rem]'
          }`}
        >
          {teacher.name}
        </h3>
        <p className="m-0 mt-0.5 text-xs sm:text-sm leading-snug text-stone">
          {teacher.role}
        </p>

        <CutoutFillet
          variant="bl-inner"
          surface={surface}
          size={20}
          className="absolute bottom-[calc(100%-1px)] left-0 size-5"
        />
        <CutoutFillet
          variant="bl-inner"
          surface={surface}
          size={20}
          className="absolute bottom-0 left-[calc(100%-1px)] size-5"
        />
      </div>
    </article>
  );
}
