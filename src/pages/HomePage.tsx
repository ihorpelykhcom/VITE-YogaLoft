import { Layout } from '../components/layout/Layout';
import { CtaSection } from '../components/sections/CtaSection';
import { FaqSection } from '../components/sections/FaqSection';
import { HomeHero } from '../components/sections/HomeHero';
import { MethodSection } from '../components/sections/MethodSection';
import { PricingSection } from '../components/sections/PricingSection';
import { StudioSlider } from '../components/sections/StudioSlider';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { ActionLink } from '../components/ui/ActionLink';
import { ClassCard } from '../components/ui/ClassCard';
import { FeaturePill } from '../components/ui/FeaturePill';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TeacherCard } from '../components/ui/TeacherCard';
import { BENEFITS, CLASSES, HOME_STATS, PAIN_ITEMS, TEACHERS } from '../data';

export function HomePage() {
  const featuredClasses = CLASSES.slice(0, 4);
  const homeTeachers = TEACHERS.slice(0, 3);

  return (
    <Layout onHero title="YogaLoft — Студія йоги та турботи про тіло">
      <HomeHero />

      {/* Pain Section — Clean Hairline Grid */}
      <section className="section">
        <div className="yg-container">
          <SectionHeading
            eyebrow="Впізнаєте себе?"
            title="Більше простору для руху у звичайному дні."
            description="М’які заняття допомагають приділити увагу руху, диханню та відпочинку у власному темпі."
            align="center"
            className="max-w-2xl"
            descriptionClassName="max-w-xl"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-white border border-border rounded-2xl overflow-hidden mt-12 sm:mt-14">
            {PAIN_ITEMS.map((item, idx) => {
              const dividerClasses = [
                idx < PAIN_ITEMS.length - 1 ? 'border-b' : 'border-b-0',
                idx < 4 ? 'sm:border-b' : 'sm:border-b-0',
                idx % 2 === 0 ? 'sm:border-r' : 'sm:border-r-0',
                idx < 3 ? 'lg:border-b' : 'lg:border-b-0',
                idx % 3 !== 2 ? 'lg:border-r' : 'lg:border-r-0',
              ].join(' ');

              return (
                <FeaturePill
                  key={item.text}
                  icon={item.icon}
                  text={item.text}
                  className={`border-border ${dividerClasses}`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section bg-white rounded-[32px] sm:rounded-[40px] border-y border-border/70">
        <div className="yg-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-16 items-center">
          <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden border border-border bg-sand">
            <img
              alt="Жінка сидить на подушці для медитації з чашкою чаю у залитій сонцем студії YogaLoft"
              src="/assets/home/studio-quiet-tea-moment.webp"
              className="block w-full h-full object-cover object-center"
              loading="lazy"
            />
          </div>
          <div>
            <h2 className="m-0 font-serif font-medium text-heading leading-[1.06] tracking-[-0.025em] text-4xl sm:text-5xl lg:text-[3.5rem] mb-6 max-w-xl">
              Спокійний простір, щоб повернутися до себе.
            </h2>
            <p className="m-0 text-base sm:text-lg leading-relaxed text-stone max-w-xl">
              YogaLoft виріс із маленької домашньої практики у студію, побудовану навколо простої
              ідеї: йога має повертати легкість у тіло й дихання. Незалежно від того, чи ви вперше
              на килимку, чи повертаєтеся після довгої перерви, викладач підбере зручний темп і
              підтримку саме для вас.
            </p>
            <div className="grid grid-cols-3 gap-6 border-y border-border py-7 my-8 max-w-xl">
              {HOME_STATS.map((stat) => (
                <div key={stat.label}>
                  <strong className="font-serif text-4xl sm:text-5xl leading-none font-medium text-heading block tracking-tight lining-nums tabular-nums">
                    {stat.value}
                  </strong>
                  <span className="text-xs sm:text-sm text-stone block mt-2">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
            <ActionLink to="/about" variant="outline">
              Читати нашу історію
            </ActionLink>
          </div>
        </div>
      </section>

      <MethodSection />

      {/* Home Classes */}
      <section className="section bg-sand rounded-[32px] sm:rounded-[40px] border-y border-border/70">
        <div className="yg-container">
          <div className="flex flex-col sm:flex-row justify-between gap-6 items-start sm:items-end mb-10 sm:mb-12">
            <SectionHeading
              eyebrow="Заняття"
              title="Заняття для різного темпу й досвіду"
              className="max-w-2xl"
            />
            <ActionLink to="/classes" variant="outline" className="shrink-0">
              Усі заняття
            </ActionLink>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {featuredClasses.map((item) => (
              <ClassCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & Slider */}
      <section className="section">
        <div className="yg-container">
          <SectionHeading
            eyebrow="Переваги"
            title="Рухайтеся у комфортному для себе темпі"
            align="center"
            className="max-w-2xl"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-white border border-border rounded-2xl overflow-hidden my-10 sm:my-14">
            {BENEFITS.map((item, idx) => {
              const dividerClasses = [
                idx < BENEFITS.length - 1 ? 'border-b' : 'border-b-0',
                idx < 4 ? 'sm:border-b' : 'sm:border-b-0',
                idx % 2 === 0 ? 'sm:border-r' : 'sm:border-r-0',
                idx < 3 ? 'lg:border-b' : 'lg:border-b-0',
                idx % 3 !== 2 ? 'lg:border-r' : 'lg:border-r-0',
              ].join(' ');

              return (
                <FeaturePill
                  key={item.text}
                  icon={item.icon}
                  text={item.text}
                  darkIcon
                  className={`border-border ${dividerClasses}`}
                />
              );
            })}
          </div>

          <StudioSlider />
        </div>
      </section>

      {/* Teachers */}
      <section className="section bg-white rounded-[32px] sm:rounded-[40px] border-y border-border/70">
        <div className="yg-container">
          <SectionHeading
            eyebrow="Ваші викладачі"
            title="Знайомтеся з тими, хто вестиме вас."
            description="Невелика, досвідчена команда. Кожне заняття веде викладач, який знає ваше ім’я, темп і особливості спини."
            align="center"
            className="max-w-2xl"
            descriptionClassName="max-w-xl"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-10 mt-12 sm:mt-14 max-w-sm sm:max-w-none mx-auto">
            {homeTeachers.map((teacher) => (
              <TeacherCard key={teacher.name} teacher={teacher} />
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <ActionLink to="/about#teachers" variant="outline">
              Уся команда
            </ActionLink>
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <CtaSection />
    </Layout>
  );
}
