import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../../data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';

export function FaqSection() {
  return (
    <section id="faq" className="section">
      <div className="yg-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 className="m-0 font-serif font-medium text-heading leading-[1.06] tracking-[-0.025em] text-4xl sm:text-5xl mb-4">
              Відповіді на ваші запитання.
            </h2>
            <p className="m-0 text-base sm:text-lg leading-relaxed text-stone">
              Усе, що варто знати перед першим заняттям. Залишилися запитання? Напишіть нам.
            </p>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="faq-0"
            className="lg:col-span-7 bg-white border border-border rounded-2xl px-6 sm:px-8 divide-y divide-border"
          >
            {FAQ_ITEMS.map((item, idx) => (
              <AccordionItem
                key={item.question}
                value={`faq-${idx}`}
                className="border-b-0"
              >
                <AccordionTrigger className="py-5 sm:py-6 gap-5 text-left text-base sm:text-lg font-medium text-heading no-underline hover:no-underline hover:text-terracotta transition-colors [&_[data-slot=accordion-trigger-icon]]:hidden">
                  <span>{item.question}</span>
                  <Plus
                    aria-hidden="true"
                    className="size-5 shrink-0 text-terracotta transition-transform duration-200 group-aria-expanded/accordion-trigger:rotate-45"
                  />
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-4 text-sm sm:text-base leading-relaxed text-stone">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
