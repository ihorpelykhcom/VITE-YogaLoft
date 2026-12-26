import { Link } from 'react-router-dom';
import { CtaSection } from '../components/sections/CtaSection';
import { PageIntro } from '../components/ui/PageIntro';
import { PostAuthor } from '../components/ui/PostAuthor';
import { PostMeta } from '../components/ui/PostMeta';
import { JournalCard } from '../components/ui/JournalCard';
import { Layout } from '../components/layout/Layout';
import { JOURNAL_POSTS } from '../data';

export function JournalPage() {
  const featured = JOURNAL_POSTS[0];
  const posts = JOURNAL_POSTS.slice(1);

  return (
    <Layout title="Журнал — YogaLoft">
      <PageIntro
        eyebrow="Журнал"
        title="Нотатки зі студії."
        description="Роздуми про дихання, рух і спокійніший ритм життя — а також новини нашої спільноти."
      />

      <section className="section bg-sand">
        <div className="yg-container">
          <Link
            to={`/journal/${featured.slug}`}
            className="group text-inherit no-underline grid grid-cols-1 md:grid-cols-[1fr_1.15fr] bg-linen border border-border rounded-3xl overflow-hidden md:min-h-[400px] lg:min-h-[440px] transition-[color,background-color,border-color,opacity,box-shadow] duration-200 ease-out hover:border-border-strong hover:shadow-sm focus-visible:outline-2 focus-visible:outline-forest focus-visible:outline-offset-4"
          >
            <img
              alt={featured.title}
              src={`/assets/${featured.image}`}
              className="block max-w-full object-cover w-full h-64 sm:h-76 md:h-[400px] lg:h-[440px]  "
            />
            <div className="p-6 md:p-8 lg:p-12 self-center">
              <PostMeta category={featured.category} date={featured.date} />
              <h2 className="my-5 font-serif font-medium text-heading leading-tight tracking-tight text-2xl sm:text-3xl lg:text-4xl">
                {featured.title}
              </h2>
              <p className="m-0 text-base lg:text-lg leading-relaxed text-stone">
                {featured.excerpt}
              </p>
              <PostAuthor author={featured.author} />
            </div>
          </Link>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-4 lg:gap-5 mt-7 sm:mt-10">
            {posts.map((post) => (
              <JournalCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </Layout>
  );
}
