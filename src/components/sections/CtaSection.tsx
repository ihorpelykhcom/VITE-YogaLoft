import { ActionLink } from '../ui/ActionLink';

export function CtaSection() {
  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="yg-container">
        <div
          className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden min-h-[420px] sm:min-h-[480px] grid place-items-center text-center text-oat bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(0deg, rgba(31, 20, 25, 0.86) 0%, rgba(31, 20, 25, 0.50) 58%, rgba(31, 20, 25, 0.25) 100%), url('/assets/layout/cta-seated-stretch.webp')",
          }}
        >
          <div className="max-w-xl mx-auto py-14 px-6">
            <h2 className="m-0 font-serif font-medium text-linen leading-[1.06] tracking-[-0.025em] text-4xl sm:text-5xl lg:text-6xl mb-5">
              Почніть із заняття для себе.
            </h2>
            <p className="m-0 text-base sm:text-lg leading-relaxed mb-8 text-oat/90">
              Приходьте за 10 хвилин до старту. Килимок, болстери, блоки та теплий чай ми вже
              підготували для вас.
            </p>
            <ActionLink to="/contact" variant="light">
              Записатися на заняття
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
