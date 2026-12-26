interface PostMetaProps {
  category: string;
  date: string;
}

export function PostMeta({ category, date }: PostMetaProps) {
  return (
    <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm leading-relaxed text-stone">
      <span className="text-xs font-medium px-3 py-1 rounded-full bg-sand border border-border text-forest w-fit whitespace-nowrap">
        {category}
      </span>
      <time className="tabular-nums">{date}</time>
    </div>
  );
}
