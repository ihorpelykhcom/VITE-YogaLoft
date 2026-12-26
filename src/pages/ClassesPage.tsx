import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useState } from 'react';
import { CtaSection } from '../components/sections/CtaSection';
import { PricingSection } from '../components/sections/PricingSection';
import { ScheduleSection } from '../components/sections/ScheduleSection';
import { ClassCard } from '../components/ui/ClassCard';
import { PageIntro } from '../components/ui/PageIntro';
import { Button } from '../components/ui/ActionButton';
import { Layout } from '../components/layout/Layout';
import { CLASSES, FILTER_OPTIONS } from '../data';

interface FilterSelectProps {
  label: string;
  name: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}

function FilterSelect({
  label,
  name,
  value,
  options,
  onChange,
}: FilterSelectProps) {
  return (
    <Label className="text-sm font-medium text-heading grid gap-2 w-full sm:flex-1 sm:min-w-0 lg:flex-none lg:w-56">
      {label}
      <Select name={name} value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full h-12 rounded-xl border-border-strong/80 bg-white px-4 text-sm font-medium text-heading shadow-2xs transition-colors hover:border-forest/40 focus-visible:border-forest focus-visible:ring-forest/15">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Label>
  );
}

export function ClassesPage() {
  const [level, setLevel] = useState('Усі');
  const [styleFilter, setStyleFilter] = useState('Усі');
  const [format, setFormat] = useState('Усі');

  const filteredClasses = CLASSES.filter((cls) => {
    const okLevel = level === 'Усі' || cls.level === level;
    const okStyle = styleFilter === 'Усі' || cls.style === styleFilter;
    const okFormat = format === 'Усі' || cls.format === format;
    return okLevel && okStyle && okFormat;
  });

  const resetFilters = () => {
    setLevel('Усі');
    setStyleFilter('Усі');
    setFormat('Усі');
  };

  return (
    <Layout title="Заняття — YogaLoft">
      <PageIntro
        eyebrow="Наша практика"
        title="Знайдіть практику, що пасує до вашого дня."
        description="Шість способів рухатися, дихати й заспокоюватися — у нашій студії у Фіцрої або в прямій трансляції у вашій вітальні."
      />

      <section className="section">
        <div className="yg-container">
          <form
            aria-label="Фільтр занять"
            onSubmit={(e) => e.preventDefault()}
            className="grid grid-cols-1 sm:flex sm:items-end gap-4 sm:gap-3 lg:gap-4 mb-8 sm:mb-11"
          >
            <FilterSelect
              label="Рівень"
              name="level"
              value={level}
              options={FILTER_OPTIONS.levels}
              onChange={setLevel}
            />
            <FilterSelect
              label="Стиль"
              name="style"
              value={styleFilter}
              options={FILTER_OPTIONS.styles}
              onChange={setStyleFilter}
            />
            <FilterSelect
              label="Формат"
              name="format"
              value={format}
              options={FILTER_OPTIONS.formats}
              onChange={setFormat}
            />

            <Button
              variant="outline"
              onClick={resetFilters}
              className="mt-1 sm:mt-0 sm:ml-auto text-sm px-3.5 lg:px-4.5"
            >
              Скинути фільтри
            </Button>
          </form>

          {filteredClasses.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredClasses.map((item) => (
                <ClassCard key={item.slug} item={item} surface="linen" />
              ))}
            </div>
          ) : (
            <p className="m-0 p-12 text-center text-stone" role="status">
              За цими фільтрами занять не знайдено. Спробуйте іншу комбінацію.
            </p>
          )}
        </div>
      </section>

      <ScheduleSection />
      <PricingSection />
      <CtaSection />
    </Layout>
  );
}
