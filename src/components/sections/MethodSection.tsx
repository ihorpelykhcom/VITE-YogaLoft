import { METHOD_STEPS } from '../../data';
import { ActionLink } from '../ui/ActionLink';
import { CutoutFillet } from '../ui/CutoutCorner';

export function MethodSection() {
  return (
    <section className="section">
      <div className="yg-container grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-20 items-start">
        <div className="lg:sticky lg:top-28 lg:max-w-md">
          <h2 className="m-0 font-serif font-medium text-heading leading-[1.06] tracking-[-0.025em] text-4xl sm:text-5xl lg:text-[3.5rem] mb-5">
            Простий шлях назад до себе.
          </h2>
          <p className="m-0 text-base sm:text-lg leading-relaxed text-stone mb-8">
            Кожне заняття проходить через три послідовні етапи: спочатку дихання, потім м’який
            рух і глибоке відновлення наприкінці.
          </p>
          <ActionLink to="/contact" variant="primary">
            Забронювати місце
          </ActionLink>
        </div>

        <div className="grid gap-6">
          {METHOD_STEPS.map((step) => (
            <article
              key={step.number}
              className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] overflow-hidden bg-linen"
            >
              <img
                alt={step.alt}
                src={`/assets/${step.image}`}
                className="block w-full h-full object-cover rounded-3xl"
                loading="lazy"
              />

              {/* Top-left cutout step number matching linen section */}
              <div className="absolute -top-px -left-px z-10 bg-linen pt-2.5 pr-4 pb-2 pl-4 rounded-br-[22px]">
                <span className="block font-serif text-3xl sm:text-[2.15rem] leading-none lining-nums tabular-nums text-heading">
                  {step.number}
                </span>
                <CutoutFillet
                  variant="tl-inner"
                  surface="linen"
                  size={20}
                  className="absolute top-0 left-[calc(100%-1px)] size-5"
                />
                <CutoutFillet
                  variant="tl-inner"
                  surface="linen"
                  size={20}
                  className="absolute top-[calc(100%-1px)] left-0 size-5"
                />
              </div>

              {/* Bottom-left cutout title & copy matching linen section */}
              <div className="absolute -bottom-px -left-px z-10 bg-linen max-w-[84%] sm:max-w-[78%] pt-4 pr-6 pb-4 pl-4 sm:pt-5 sm:pr-7 sm:pb-5 sm:pl-5 rounded-tr-[28px]">
                <h3 className="m-0 font-serif font-medium text-heading leading-tight tracking-tight text-3xl sm:text-4xl mb-2">
                  {step.title}
                </h3>
                <p className="m-0 text-sm sm:text-base leading-relaxed max-w-md text-stone">
                  {step.description}
                </p>
                <CutoutFillet
                  variant="bl-inner"
                  surface="linen"
                  size={24}
                  className="absolute bottom-[calc(100%-1px)] left-0 size-6"
                />
                <CutoutFillet
                  variant="bl-inner"
                  surface="linen"
                  size={24}
                  className="absolute bottom-0 left-[calc(100%-1px)] size-6"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
