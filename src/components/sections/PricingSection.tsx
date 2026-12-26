import { PRICING_TIERS } from '../../data';
import { SectionHeading } from '../ui/SectionHeading';
import { PricingCard } from '../ui/PricingCard';

export function PricingSection() {
  return (
    <section id="pricing" className="section bg-sand rounded-[32px] sm:rounded-[40px] border-y border-border/70">
      <div className="yg-container">
        <SectionHeading
          eyebrow="Ціни"
          title="Прозорі тарифи з гнучкою паузою."
          description="Оберіть разовий візит або пакет, який пасує до вашого графіка."
          align="center"
          className="max-w-2xl"
          descriptionClassName="max-w-xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10 sm:mt-14 max-w-md md:max-w-none mx-auto items-stretch">
          {PRICING_TIERS.map((tier) => (
            <PricingCard key={tier.name} tier={tier} />
          ))}
        </div>
        <p className="m-0 mt-6 text-center text-xs sm:text-sm text-stone">
          Усі ціни вказано в австралійських доларах.
        </p>
      </div>
    </section>
  );
}
