import { Navigate, useParams } from 'react-router-dom';
import { CtaSection } from '../components/sections/CtaSection';
import { ActionLink } from '../components/ui/ActionLink';
import { ClassCard } from '../components/ui/ClassCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Layout } from '../components/layout/Layout';
import { CLASSES } from '../data';

export function ClassDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const cls = CLASSES.find((item) => item.slug === slug);

  if (!cls) {
    return <Navigate to="/classes" replace />;
  }

  const related = cls.relatedSlugs
    .map((relSlug) => CLASSES.find((c) => c.slug === relSlug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <Layout title={`${cls.title} — YogaLoft`}>
      <section className="yg-container pt-28 sm:pt-32 lg:pt-36">
        <h1 className="m-0 font-serif font-medium text-heading leading-[1.08] tracking-tight text-4xl sm:text-5xl lg:text-6xl">
          {cls.title}
        </h1>
        <p className="m-0 max-w-3xl text-base sm:text-lg lg:text-xl leading-relaxed text-stone mt-4">
          {cls.summary}
        </p>

        <div className="flex flex-wrap gap-2 sm:gap-2.5 mt-6 sm:mt-8">
          {[cls.style, cls.level, cls.format, cls.duration].map((pill) => (
            <span
              key={pill}
              className="text-xs sm:text-sm leading-relaxed rounded-full bg-sand border border-border px-3 py-1.5 text-forest tabular-nums"
            >
              {pill}
            </span>
          ))}
        </div>

        <img
          alt={cls.title}
          src={`/assets/${cls.image}`}
          className="block max-w-full object-cover w-full h-76 sm:h-[440px] lg:h-[520px] rounded-2xl sm:rounded-3xl mt-6 border border-border"
        />
      </section>

      <section className="yg-container grid grid-cols-1 md:grid-cols-[1.6fr_1fr] lg:grid-cols-[1.95fr_1fr] gap-8 md:gap-8 lg:gap-18 pt-12 sm:pt-16 lg:pt-24">
        <article>
          {cls.sections.map((section, idx) => (
            <div key={section.heading}>
              <h4
                className={`mb-4 font-serif font-medium text-heading leading-snug tracking-tight text-2xl lg:text-3xl ${
                  idx === 0 ? 'mt-0' : 'mt-7'
                }`}
              >
                {section.heading}
              </h4>
              <p className="m-0 text-base leading-relaxed text-stone">
                {section.body}
              </p>
            </div>
          ))}
        </article>

        <aside className="grid grid-cols-1 sm:grid-cols-2 md:block gap-4">
          <div className="bg-sand border border-border p-6 lg:p-8 rounded-3xl">
            <h2 className="m-0 font-serif font-medium text-heading leading-tight tracking-tight text-2xl lg:text-3xl mb-6">
              Розклад і запис
            </h2>
            <dl className="m-0 grid gap-4 mb-6 text-xs sm:text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-stone">Тривалість</dt>
                <dd className="m-0 font-medium text-heading tabular-nums">
                  {cls.duration}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-stone">Частота</dt>
                <dd className="m-0 font-medium text-heading tabular-nums">
                  {cls.frequency}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-stone">Формат</dt>
                <dd className="m-0 font-medium text-heading">{cls.format}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-stone">Рівень</dt>
                <dd className="m-0 font-medium text-heading">{cls.level}</dd>
              </div>
            </dl>
            <ActionLink
              to={`/contact?class=${encodeURIComponent(cls.title)}`}
              variant="primary"
              className="text-sm lg:text-base"
            >
              Записатися на заняття
            </ActionLink>
          </div>

          <div className="flex items-center gap-3 lg:gap-4 bg-sand border border-border rounded-3xl p-5 lg:p-6 md:mt-5">
            <img
              alt={cls.teacher.name}
              src={`/assets/${cls.teacher.image}`}
              className="block max-w-full object-cover size-12 lg:size-16 rounded-full border border-border"
            />
            <div>
              <h3 className="m-0 font-serif font-medium text-heading leading-tight tracking-tight text-lg lg:text-2xl">
                {cls.teacher.name}
              </h3>
              <p className="m-0 text-xs lg:text-sm text-stone">
                {cls.teacher.role}
              </p>
            </div>
          </div>
        </aside>
      </section>

      <section className="section">
        <div className="yg-container">
          <SectionHeading
            eyebrow="Галерея"
            title="Погляд усередину практики."
            titleSize="md"
            className="mb-7 sm:mb-10"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {cls.gallery.map((photo) => (
              <img
                key={photo.src}
                alt={photo.alt}
                src={`/assets/${photo.src}`}
                className="block max-w-full object-cover w-full h-64 sm:h-72 lg:h-90 rounded-2xl border border-border"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="yg-container">
          <SectionHeading
            eyebrow="Більше практик"
            title="Інші способи практикувати."
            titleSize="md"
            className="mb-7 sm:mb-10"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {related.map((item) => (
              <ClassCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </Layout>
  );
}
