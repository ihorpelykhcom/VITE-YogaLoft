import { CtaSection } from '../components/sections/CtaSection';
import { CutoutFillet } from '../components/ui/CutoutCorner';
import { Eyebrow } from '../components/ui/Eyebrow';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TeacherCard } from '../components/ui/TeacherCard';
import { Layout } from '../components/layout/Layout';
import {
  ABOUT_STATS,
  APPROACH_PRINCIPLES,
  STUDIO_DETAILS,
  TEACHERS,
  VALUES_CARDS,
} from '../data';

export function AboutPage() {
  return (
    <Layout title="Про нас — YogaLoft">
      <section className="pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="yg-container">
          <Eyebrow className="mb-6 md:mb-8">Про YogaLoft</Eyebrow>
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] lg:grid-cols-[1fr_22rem] gap-6 md:gap-8 lg:gap-12 items-center">
            <h1 className="m-0 font-serif font-medium text-heading leading-[1.08] tracking-tight text-4xl sm:text-5xl lg:text-6xl max-w-3xl">
              Спокійніший спосіб проживати свої дні.
            </h1>
            <p className="m-0 text-base sm:text-lg lg:text-xl leading-relaxed text-stone max-w-xl md:max-w-none">
              YogaLoft — камерна студія йоги у Фіцрої. Тут можна рухатися у
              власному темпі й обрати практику відповідно до свого досвіду.
            </p>
          </div>
          <img
            alt="Викладачка веде заняття в малій групі серед учнів на болстерах у світлому залі"
            src="/assets/about/hero-small-group-studio.webp"
            className="block max-w-full object-cover w-full h-80 sm:h-[440px] lg:h-[520px] rounded-2xl sm:rounded-3xl mt-7 sm:mt-8 border border-border"
          />
        </div>
      </section>

      <section id="story" className="section">
        <div className="yg-container grid grid-cols-1 md:grid-cols-[38%_1fr] lg:grid-cols-[27.5rem_1fr] gap-8 lg:gap-12 items-center">
          <img
            alt="Наомі Гарт сидить на плетеній подушці біля залитого сонцем вікна з рослинами"
            src="/assets/about/founder-naomi-hart.webp"
            className="block max-w-full object-cover w-full max-w-md md:max-w-none h-[420px] sm:h-[480px] lg:h-[560px] rounded-2xl border border-border"
          />
          <div>
            <Eyebrow>Наша історія</Eyebrow>
            <h2 className="m-0 font-serif font-medium text-heading leading-[1.15] tracking-tight text-3xl sm:text-4xl lg:text-[2.75rem] mb-6 max-w-2xl">
              YogaLoft почався з однієї тихої обіцянки.
            </h2>
            <p className="m-0 text-base lg:text-lg leading-relaxed text-stone mb-5 max-w-2xl">
              Я роками гналася за «ідеальною» практикою — тиснула сильніше,
              тримала пози довше, порівнювала себе з іншими в залі. Це зробило
              мене сильною, але виснаженою і ще дальшою від самої себе, ніж на
              початку.
            </p>
            <p className="m-0 text-base lg:text-lg leading-relaxed text-stone mb-6 max-w-2xl">
              YogaLoft — це та студія, до якої я мріяла зайти тоді. Місце з
              теплим світлом і м’якою атмосферою, де мета — не нахилитися
              глибше, а почуватися вдома у власному тілі. Ми відкрили двері з
              трьома килимками й великою вірою — і відтоді все будуємо на
              легкості.
            </p>
            <h3 className="m-0 font-serif font-medium text-heading leading-tight tracking-tight text-2xl sm:text-3xl mb-1.5">
              Наомі Гарт
            </h3>
            <p className="m-0 text-sm sm:text-base text-stone max-w-2xl">
              Засновниця та провідна викладачка
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="yg-container">
          <div className="max-w-xl">
            <Eyebrow>Наш підхід</Eyebrow>
            <h2 className="m-0 font-serif font-medium text-heading leading-[1.15] tracking-tight text-3xl sm:text-4xl mb-4">
              Йога, орієнтована на ваше самопочуття.
            </h2>
            <p className="m-0 text-base sm:text-lg leading-relaxed text-stone max-w-xl">
              Три принципи, що формують кожне наше заняття.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16 xl:gap-20 mt-10 md:mt-14 lg:mt-20 lg:px-10">
            {APPROACH_PRINCIPLES.map((item) => (
              <article key={item.number}>
                <span className="font-serif text-4xl sm:text-[2.75rem] leading-none text-terracotta tracking-tight block mb-4 lining-nums tabular-nums">
                  {item.number}
                </span>
                <h3 className="m-0 font-serif font-medium text-heading leading-tight tracking-tight text-2xl mb-3">
                  {item.title}
                </h3>
                <p className="m-0 text-sm md:text-base leading-relaxed text-stone">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="yg-container">
          <div className="relative h-80 sm:h-[480px] lg:h-[640px] overflow-hidden bg-linen">
            <img
              alt="Сім згорнутих килимків на дерев’яній підлозі у залитій сонцем студії з рослинами"
              src="/assets/about/studio-rolled-mats-sunlight.webp"
              className="block max-w-full object-cover w-full h-full rounded-3xl"
            />
            <div className="absolute -bottom-px -left-px z-10 bg-linen max-w-[90%] sm:max-w-lg pt-5 pr-7 pb-5 pl-5 sm:pt-7 sm:pr-9 sm:pb-6 sm:pl-7 rounded-tr-[32px]">
              <h2 className="m-0 mb-3 font-serif font-medium text-heading leading-[1.06] tracking-tight text-3xl sm:text-5xl">
                Кімната, що
                <br />
                видихає разом із вами.
              </h2>
              <p className="m-0 text-sm sm:text-base lg:text-lg leading-relaxed text-stone">
                Тепле дерево під ногами, рослини в кожному куточку та світло, що
                м’яко змінюється впродовж дня — простір, який розслабляє плечі
                ще до першого вдиху.
              </p>
              <CutoutFillet
                variant="bl-inner"
                surface="linen"
                size={28}
                className="absolute bottom-[calc(100%-1px)] left-0 size-7"
              />
              <CutoutFillet
                variant="bl-inner"
                surface="linen"
                size={28}
                className="absolute bottom-0 left-[calc(100%-1px)] size-7"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="teachers" className="section bg-sand">
        <div className="yg-container">
          <SectionHeading
            eyebrow="Ваші викладачі"
            title="Люди, які тримають для вас простір."
          />
          <p className="m-0 text-base sm:text-lg lg:text-xl leading-relaxed text-stone max-w-xl">
            Чотири викладачі ведуть заняття різних напрямів і рівнів. Оберіть практику, яка відповідає вашому досвіду.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-9 sm:mt-12 max-w-sm sm:max-w-none mx-auto">
            {TEACHERS.map((teacher) => (
              <TeacherCard
                key={teacher.name}
                teacher={teacher}
                compact
                surface="sand"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="yg-container grid grid-cols-1 md:grid-cols-[1fr_1.7fr] lg:grid-cols-[22.5rem_1fr] gap-8 lg:gap-16 xl:gap-22">
          <div>
            <SectionHeading
              eyebrow="У студії YogaLoft"
              title="Що потрібно для практики."
            />
            <p className="m-0 text-base lg:text-lg leading-relaxed text-stone max-w-xl">
              Умови занять і доступні формати зібрані тут, щоб ви могли
              заздалегідь обрати зручний варіант.
            </p>
          </div>
          <div>
            {STUDIO_DETAILS.map((cert) => (
              <div
                key={cert.title}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4 lg:gap-6 py-4.5 lg:p-6 border-b border-border-strong"
              >
                <h3 className="m-0 font-serif font-medium text-heading leading-snug text-lg lg:text-2xl">
                  <span className="text-terracotta mr-2">•</span>
                  {cert.title}
                </h3>
                <p className="m-0 pl-4 sm:pl-0 text-xs lg:text-base text-stone whitespace-nowrap tabular-nums">
                  {cert.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="yg-container">
          <div className="flex flex-col sm:flex-row justify-between gap-6 sm:gap-8 lg:gap-12 items-start sm:items-end mb-8 sm:mb-12">
            <SectionHeading
              eyebrow="Чому YogaLoft"
              title="Маленька студія. Велика турбота."
            />
            <p className="m-0 sm:max-w-md text-base lg:text-lg leading-relaxed text-stone">
              Ми свідомо тримаємо групи до 8 учасників, щоб кожне заняття було
              особистим, а викладач приділяв увагу кожному.
            </p>
          </div>

          <div className="bg-linen border border-border rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
              {ABOUT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="px-6 py-8 sm:py-10 lg:py-12 text-center"
                >
                  <strong className="font-serif text-5xl lg:text-6xl font-medium tracking-tight leading-none text-heading lining-nums tabular-nums block">
                    {stat.value}
                  </strong>
                  <p className="m-0 text-sm text-stone mt-3">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-border">
              {VALUES_CARDS.map((card, idx) => {
                const dividerClasses = [
                  idx < VALUES_CARDS.length - 1 ? 'border-b' : 'border-b-0',
                  idx < 2 ? 'sm:border-b' : 'sm:border-b-0',
                  idx % 2 === 0 ? 'sm:border-r' : 'sm:border-r-0',
                  'lg:border-b-0',
                  idx < VALUES_CARDS.length - 1 ? 'lg:border-r' : 'lg:border-r-0',
                ].join(' ');

                return (
                  <article
                    key={card.title}
                    className={`p-6 sm:p-7 lg:p-8 border-border transition-colors duration-150 hover:bg-white/60 ${dividerClasses}`}
                  >
                    <h3 className="m-0 font-serif font-medium text-heading leading-snug tracking-tight text-xl lg:text-[1.4rem] mb-2.5">
                      {card.title}
                    </h3>
                    <p className="m-0 text-sm leading-relaxed text-stone">
                      {card.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </Layout>
  );
}
