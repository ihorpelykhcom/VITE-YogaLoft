import { Navigate, useParams } from 'react-router-dom';
import { CtaSection } from '../components/sections/CtaSection';
import { PostAuthor } from '../components/ui/PostAuthor';
import { PostMeta } from '../components/ui/PostMeta';
import { JournalCard } from '../components/ui/JournalCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Layout } from '../components/layout/Layout';
import { JOURNAL_POSTS } from '../data';

export function JournalDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = JOURNAL_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return <Navigate to="/journal" replace />;
  }

  const related = post.relatedSlugs
    .map((relSlug) => JOURNAL_POSTS.find((p) => p.slug === relSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <Layout title={`${post.title} — YogaLoft`}>
      <section className="yg-container pt-28 sm:pt-32 lg:pt-36">
        <PostMeta category={post.category} date={post.date} />

        <h1 className="mt-6 mb-4 font-serif font-medium text-heading leading-[1.08] tracking-tight text-4xl sm:text-5xl lg:text-6xl max-w-4xl">
          {post.title}
        </h1>
        <p className="m-0 max-w-3xl text-base sm:text-lg lg:text-xl leading-relaxed text-stone">
          {post.excerpt}
        </p>

        <PostAuthor author={post.author} />

        <img
          alt={post.title}
          src={`/assets/${post.image}`}
          className="block max-w-full object-cover w-full h-76 sm:h-[440px] lg:h-[520px] rounded-2xl sm:rounded-3xl mt-8 border border-border"
        />
      </section>

      <article className="narrow my-10 sm:my-16 lg:mb-20">
        {post.body.map((block, index) => {
          if (block.type === 'h2') {
            return (
              <h2
                key={index}
                className="mt-8 mb-4 font-serif font-medium text-heading leading-tight tracking-tight text-3xl lg:text-4xl"
              >
                {block.text}
              </h2>
            );
          }
          if (block.type === 'h3') {
            return (
              <h3
                key={index}
                className="mt-7 mb-3.5 font-serif font-medium text-heading leading-tight tracking-tight text-2xl lg:text-[1.625rem]"
              >
                {block.text}
              </h3>
            );
          }
          return (
            <p
              key={index}
              className="m-0 mb-5 text-base lg:text-lg leading-relaxed text-stone"
            >
              {block.text}
            </p>
          );
        })}
      </article>

      <section className="section bg-sand">
        <div className="yg-container">
          <SectionHeading
            eyebrow="Більше з журналу"
            title="Читайте далі."
            titleSize="md"
            className="mb-7 sm:mb-10"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-4 lg:gap-5">
            {related.map((relPost) => (
              <JournalCard key={relPost.slug} post={relPost} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </Layout>
  );
}
