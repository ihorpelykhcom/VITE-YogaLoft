import { ArrowUpRight, MapPin } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { useState, type FormEvent, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '../components/ui/ActionButton';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Layout } from '../components/layout/Layout';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  STUDIO_ADDRESS,
  STUDIO_HOURS,
  STUDIO_MAPS_URL,
} from '../data';

const inputClasses =
  'bg-sand border border-border rounded-xl outline-none w-full text-base md:text-sm py-3 px-4 text-forest h-12 transition-colors duration-200 ease-out hover:border-border-strong focus:outline-2 focus:outline-forest/50 focus:outline-offset-2 placeholder:text-stone-light';

function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="lg:pl-14 relative">
      <span aria-hidden="true" className="absolute left-0 top-0 hidden size-10 place-items-center rounded-full border border-border bg-sand text-terracotta lg:grid">
        <MapPin size={18} />
      </span>
      <dt className="text-xs sm:text-sm text-stone">{label}</dt>
      <dd className="m-0 text-base lg:text-lg leading-relaxed text-heading break-words">
        {children}
      </dd>
    </div>
  );
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const requestedClass = searchParams.get('class');
  const requestedPlan = searchParams.get('plan');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(
    requestedClass
      ? `Мене цікавить заняття «${requestedClass}».`
      : requestedPlan
        ? `Мене цікавить тариф «${requestedPlan}».`
        : '',
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitted(false);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 450);
  };

  return (
    <Layout title="Контакти — YogaLoft">
      <section className="pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="yg-container">
          <Eyebrow className="mb-6 md:mb-8">Зв’язатися з нами</Eyebrow>
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] lg:grid-cols-[1fr_22rem] gap-6 md:gap-8 lg:gap-12 items-center">
            <h1 className="m-0 font-serif font-medium text-heading leading-[1.08] tracking-tight text-4xl sm:text-5xl lg:text-6xl max-w-3xl">
              Будемо раді почути вас.
            </h1>
            <p className="m-0 text-base sm:text-lg lg:text-xl leading-relaxed text-stone max-w-xl md:max-w-none">
              Маєте запитання щодо занять, абонементів або першого візиту?
              Напишіть нам або просто заходьте на чай.
            </p>
          </div>
          <p className="mt-6 max-w-2xl rounded-xl border border-border bg-sand px-4 py-3 text-sm leading-relaxed text-stone">
            Залиште повідомлення, щоб дізнатися більше про заняття та абонементи.
          </p>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="yg-container grid grid-cols-1 md:grid-cols-[1.6fr_1fr] lg:grid-cols-[1.8fr_1fr] gap-4 items-start">
          <form
            onSubmit={handleSubmit}
            className="bg-linen border border-border rounded-2xl sm:rounded-3xl p-6 lg:p-8 flex flex-col gap-5 items-start"
          >
            <h2 className="m-0 font-serif font-medium text-heading leading-tight tracking-tight text-3xl lg:text-4xl mb-2">
              Напишіть нам.
            </h2>

            <Label className="grid gap-2 text-sm lg:text-base font-medium text-heading w-full">
              Ім’я
              <Input
                autoComplete="name"
                name="name"
                placeholder="Олена Коваленко"
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClasses}
              />
            </Label>

            <Label className="grid gap-2 text-sm lg:text-base font-medium text-heading w-full">
              Ел. пошта
              <Input
                autoComplete="email"
                name="email"
                placeholder="olena@example.com"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClasses}
              />
            </Label>

            <Label className="grid gap-2 text-sm lg:text-base font-medium text-heading w-full">
              Телефон (необов’язково)
              <Input
                autoComplete="tel"
                name="phone"
                placeholder="+61 400 000 000"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClasses}
              />
            </Label>

            <Label className="grid gap-2 text-sm lg:text-base font-medium text-heading w-full">
              Повідомлення
              <Textarea
                name="message"
                placeholder="Розкажіть трохи про те, що ви шукаєте..."
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="bg-sand border border-border rounded-xl outline-none w-full text-base md:text-sm py-3 px-4 text-forest h-40 md:h-36 resize-y transition-colors duration-200 ease-out hover:border-border-strong focus:outline-2 focus:outline-forest/50 focus:outline-offset-2 placeholder:text-stone-light"
              />
            </Label>

            <Button type="submit" variant="primary" withArrow={!submitting} disabled={submitting}>
              {submitting ? 'Надсилання…' : 'Надіслати повідомлення'}
            </Button>

            {submitted && (
              <div
                className="w-full rounded-xl border border-border-strong bg-sand px-4 py-3.5 text-sm leading-relaxed text-heading"
                role="status"
              >
                <strong className="block font-semibold text-forest mb-0.5">
                  Повідомлення надіслано!
                </strong>
                Дякуємо, ми отримали ваш запит і зв’яжемося з вами найближчим часом.
              </div>
            )}
          </form>

          <aside className="grid grid-cols-1 sm:grid-cols-2 md:block gap-4">
            <div className="bg-linen border border-border rounded-2xl sm:rounded-3xl p-6 lg:p-8">
              <h2 className="m-0 font-serif font-medium text-heading leading-tight tracking-tight text-2xl sm:text-3xl mb-6">
                Як нас знайти
              </h2>
              <dl className="m-0 grid gap-6">
                <InfoRow label="Телефон">{CONTACT_PHONE_DISPLAY}</InfoRow>

                <InfoRow label="Ел. пошта">{CONTACT_EMAIL}</InfoRow>

                <InfoRow label="Студія">{STUDIO_ADDRESS}</InfoRow>
              </dl>
            </div>

            <div className="bg-linen border border-border rounded-2xl sm:rounded-3xl p-6 lg:p-8 md:mt-4">
              <h2 className="m-0 font-serif font-medium text-heading leading-tight tracking-tight text-2xl sm:text-3xl mb-6">
                Години роботи
              </h2>
              <dl className="m-0 grid gap-3">
                {STUDIO_HOURS.map((row) => (
                  <div
                    key={row.label}
                    className="flex sm:block lg:flex items-center justify-between gap-2 lg:gap-4"
                  >
                    <dt className="text-xs lg:text-sm leading-relaxed text-stone">
                      {row.label}
                    </dt>
                    <dd className="m-0 text-xs lg:text-sm leading-relaxed text-heading font-medium tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="yg-container">
          <a
            aria-label="Відкрити маршрут до YogaLoft"
            href={STUDIO_MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="group text-stone no-underline h-72 sm:h-90 lg:h-[440px] rounded-3xl grid place-items-center bg-sand border border-border transition-[color,background-color,border-color,opacity,box-shadow] duration-200 ease-out hover:border-border-strong focus-visible:outline-2 focus-visible:outline-forest focus-visible:outline-offset-4"
          >
            <span className="opacity-100 sm:opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 max-w-xs sm:max-w-none text-center text-sm lg:text-base font-medium text-heading">
              {STUDIO_ADDRESS} <ArrowUpRight aria-hidden="true" className="inline size-4 align-middle" />
            </span>
          </a>
        </div>
      </section>
    </Layout>
  );
}
