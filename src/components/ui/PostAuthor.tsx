import type { TeacherItem } from '../../types/content';

export function PostAuthor({ author }: { author: TeacherItem }) {
  return (
    <div className="flex items-center gap-3 text-xs lg:text-sm mt-6">
      <img
        alt={author.name}
        src={`/assets/${author.image}`}
        className="block max-w-full object-cover size-11 rounded-full border border-border"
      />
      <div>
        <span className="font-medium text-heading block">{author.name}</span>
        <p className="m-0 text-xs lg:text-sm text-stone">{author.role}</p>
      </div>
    </div>
  );
}
