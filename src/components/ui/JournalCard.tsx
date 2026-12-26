import { Link } from 'react-router-dom';
import type { JournalPost } from '../../types/content';
import { CutoutFillet } from './CutoutCorner';

export function JournalCard({ post }: { post: JournalPost }) {
  return (
    <article className="group flex flex-col h-full bg-white border border-border rounded-2xl overflow-hidden transition-colors duration-150 hover:border-border-strong">
      <Link
        to={`/journal/${post.slug}`}
        className="text-inherit no-underline flex flex-col flex-1 focus-visible:outline-2 focus-visible:outline-forest focus-visible:outline-offset-[-2px]"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-white">
          <img
            alt={post.title}
            src={`/assets/${post.image}`}
            className="block w-full h-full object-cover rounded-t-[15px] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            loading="lazy"
          />

          {/* Top-left cutout category notch matching card body surface */}
          <div className="absolute -top-px -left-px z-10 bg-white pt-2.5 pr-4 pb-2 pl-4 rounded-br-[18px] text-xs font-medium text-terracotta leading-none">
            <span>{post.category}</span>
            <CutoutFillet
              variant="tl-inner"
              surface="white"
              size={16}
              className="absolute top-0 left-[calc(100%-1px)] size-4"
            />
            <CutoutFillet
              variant="tl-inner"
              surface="white"
              size={16}
              className="absolute top-[calc(100%-1px)] left-0 size-4"
            />
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <time className="block text-xs font-medium text-stone tabular-nums mb-3">
              {post.date}
            </time>
            <h3 className="m-0 font-serif font-medium text-heading leading-snug tracking-tight text-2xl sm:text-[1.65rem] mb-2.5 group-hover:text-forest-hover">
              {post.title}
            </h3>
            <p className="m-0 text-sm sm:text-[15px] leading-relaxed text-stone line-clamp-2">
              {post.excerpt}
            </p>
          </div>

          <div className="flex items-center gap-2.5 mt-6 pt-4 border-t border-border/70 text-xs sm:text-sm text-stone">
            <img
              alt={post.author.name}
              src={`/assets/${post.author.image}`}
              className="block size-7 rounded-full object-cover object-top"
              loading="lazy"
            />
            <span className="font-medium text-forest">{post.author.name}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
