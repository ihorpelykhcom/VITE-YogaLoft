import { ActionLink } from '../ui/ActionLink';

export function HomeHero() {
  return (
    <section
      className="min-h-[82svh] sm:min-h-[86svh] relative flex items-end pb-10 sm:pb-14 lg:pb-16 text-oat bg-cover bg-[57%_center] lg:bg-center rounded-b-[32px] sm:rounded-b-[40px] overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(31, 20, 25, 0.56), rgba(31, 20, 25, 0.14)), linear-gradient(0deg, rgba(31, 20, 25, 0.80) 0%, rgba(31, 20, 25, 0.10) 70%), url('/assets/home/hero-warrior-mountain-lake.webp')",
      }}
    >
      <div className="yg-container pt-32 sm:pt-36">
        <h1 className="m-0 font-serif font-normal text-linen leading-[0.98] tracking-[-0.03em] text-5xl sm:text-7xl lg:text-[5.5rem] mb-6 max-w-3xl">
          Знайдіть легкість
          <br />у кожному вдиху.
        </h1>
        <p className="m-0 text-base sm:text-xl leading-relaxed text-oat/90 mb-9 max-w-xl">
          Практики в малих групах у Фіцрої та спокійні онлайн-заняття з дому.
        </p>
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
          <ActionLink to="/contact" variant="light" className="w-full sm:w-auto">
            Спробувати перше заняття
          </ActionLink>
          <ActionLink
            to="/classes#schedule"
            variant="outline-pale"
            className="w-full sm:w-auto"
          >
            Дивитися розклад
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
