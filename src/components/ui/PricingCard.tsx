import { Check } from 'lucide-react';
import type { PricingTier } from '../../types/content';
import { ActionLink } from './ActionLink';

export function PricingCard({ tier }: { tier: PricingTier }) {
  const isFeatured = Boolean(tier.featured);

  return (
    <article
      className={`rounded-2xl p-7 sm:p-9 flex flex-col justify-between border transition-colors duration-150 ${
        isFeatured
          ? 'bg-forest text-oat border-forest'
          : 'bg-white text-forest border-border'
      }`}
    >
      <div>
        <h3
          className={`m-0 font-serif font-medium leading-tight tracking-tight text-3xl mb-1.5 ${
            isFeatured ? 'text-linen' : 'text-heading'
          }`}
        >
          {tier.name}
        </h3>
        <p
          className={`m-0 text-sm ${isFeatured ? 'text-oat/75' : 'text-stone'}`}
        >
          {tier.subtitle}
        </p>

        <div className="flex items-baseline gap-1.5 my-7 whitespace-nowrap tabular-nums">
          <span
            className={`text-lg ${isFeatured ? 'text-oat/70' : 'text-stone'}`}
          >
            $
          </span>
          <strong className="font-serif text-5xl sm:text-6xl font-medium leading-none tracking-tight lining-nums tabular-nums">
            {tier.price}
          </strong>
          <small
            className={`text-sm ${isFeatured ? 'text-oat/75' : 'text-stone'}`}
          >
            {tier.unit}
          </small>
        </div>

        <ul
          className={`p-0 m-0 pt-6 border-t list-none grid gap-3 ${
            isFeatured ? 'border-oat/18' : 'border-border'
          }`}
        >
          {tier.features.map((feat) => (
            <li
              key={feat}
              className="text-sm sm:text-[15px] flex items-start gap-3 leading-snug"
            >
              <Check
                aria-hidden="true"
                className={`size-4 shrink-0 mt-0.5 ${
                  isFeatured ? 'text-terracotta' : 'text-terracotta'
                }`}
                strokeWidth={2.25}
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 pt-2">
        <ActionLink
          to={`/contact?plan=${encodeURIComponent(tier.name)}`}
          variant={isFeatured ? 'light' : 'primary'}
          className="w-full"
        >
          Запитати про тариф
        </ActionLink>
      </div>
    </article>
  );
}
