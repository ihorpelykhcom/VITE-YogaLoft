import { Layout } from '../components/layout/Layout';
import { PRIVACY_SECTIONS } from '../data';

export function PrivacyPage() {
  return (
    <Layout title="Політика конфіденційності — YogaLoft">
      <header className="narrow pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <h1 className="m-0 font-serif font-medium text-heading leading-[1.08] tracking-tight text-4xl sm:text-5xl lg:text-6xl">
          Політика конфіденційності.
        </h1>
        <p className="m-0 text-base text-stone mt-6 tabular-nums">
          Оновлено · 16 грудня 2026
        </p>
      </header>

      <article className="narrow pb-12 sm:pb-16 lg:pb-20">
        {PRIVACY_SECTIONS.map((sec, idx) => {
          const isLast = idx === PRIVACY_SECTIONS.length - 1;
          return (
            <section
              key={sec.heading}
              className={isLast ? 'mb-0' : 'mb-8 sm:mb-10'}
            >
              <h2 className="m-0 font-serif font-medium text-heading leading-tight tracking-tight text-2xl sm:text-3xl mb-4">
                {sec.heading}
              </h2>
              <p className="m-0 text-base sm:text-lg leading-relaxed text-stone">
                {sec.body}
              </p>
            </section>
          );
        })}
      </article>
    </Layout>
  );
}
