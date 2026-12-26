import { FEATURED_TESTIMONIAL, TESTIMONIALS } from '../../data';
import type { Testimonial } from '../../types/content';
import { StarIcon } from '../ui/Icons';
import { SectionHeading } from '../ui/SectionHeading';

function TestimonialCard({ name, role, image, quote }: Testimonial) {
  return (
    <article className="flex flex-col justify-between gap-6">
      <div>
        <div
          aria-label="5 із 5 зірок"
          className="flex gap-1 text-terracotta mb-4"
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <StarIcon key={idx} className="size-4" />
          ))}
        </div>
        <blockquote className="m-0 font-serif italic text-2xl leading-snug text-heading">
          «{quote}»
        </blockquote>
      </div>
      <div className="flex items-center gap-3.5 pt-4 border-t border-border/70">
        <img
          alt={name}
          src={`/assets/${image}`}
          className="block object-cover object-top size-11 rounded-full border border-border shrink-0"
          loading="lazy"
        />
        <div>
          <h3 className="m-0 font-serif font-medium text-heading text-xl leading-tight">
            {name}
          </h3>
          <p className="m-0 text-xs text-stone">{role}</p>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  return (
    <section className="section">
      <div className="wide">
        <SectionHeading
          eyebrow="Відгуки"
          title="Що учасники цінують у заняттях."
          align="center"
          className="max-w-3xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-center mt-12 sm:mt-14 pb-12 border-b border-border">
          <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-border bg-sand">
            <img
              alt={FEATURED_TESTIMONIAL.name}
              src={`/assets/${FEATURED_TESTIMONIAL.image}`}
              className="block w-full h-full object-cover object-top"
              loading="lazy"
            />
          </div>
          <div>
            <blockquote className="m-0 font-serif italic text-3xl sm:text-4xl leading-[1.2] font-normal text-heading tracking-tight">
              «{FEATURED_TESTIMONIAL.quote}»
            </blockquote>
            <p className="m-0 flex flex-wrap items-baseline gap-3 mt-7">
              <strong className="font-serif font-medium text-2xl text-heading">
                {FEATURED_TESTIMONIAL.name}
              </strong>
              <span className="text-sm text-stone">
                {FEATURED_TESTIMONIAL.role}
              </span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12 pt-12">
          {TESTIMONIALS.map((review) => (
            <TestimonialCard key={review.name} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
}
