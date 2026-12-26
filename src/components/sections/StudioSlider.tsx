import { useEffect, useState } from 'react';
import { STUDIO_SLIDES } from '../../data';
import { Button } from '../ui/button';
import type { CarouselApi } from '../ui/carousel';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../ui/carousel';

export function StudioSlider() {
  const [api, setApi] = useState<CarouselApi>();
  const [index, setIndex] = useState(0);
  const slideCount = STUDIO_SLIDES.length;

  useEffect(() => {
    if (!api) return;
    const updateIndex = () => setIndex(api.selectedScrollSnap());
    updateIndex();
    api.on('select', updateIndex);
    return () => {
      api.off('select', updateIndex);
    };
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      opts={{ align: 'start', loop: true }}
      aria-label="Галерея фото студії"
      className="relative overflow-hidden rounded-3xl border border-border bg-sand"
    >
      <CarouselContent className="ml-0">
        {STUDIO_SLIDES.map((slide) => (
          <CarouselItem key={slide.image} className="basis-full pl-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] max-h-[700px]">
              <img
                alt={slide.alt}
                src={`/assets/${slide.image}`}
                className="block h-full w-full object-cover object-center"
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious
        aria-label="Попереднє фото"
        className="absolute top-1/2 left-4 z-10 size-11 -translate-y-1/2 rounded-full border border-white/40 bg-forest/70 text-linen backdrop-blur-sm hover:bg-forest sm:left-6"
      />
      <CarouselNext
        aria-label="Наступне фото"
        className="absolute top-1/2 right-4 z-10 size-11 -translate-y-1/2 rounded-full border border-white/40 bg-forest/70 text-linen backdrop-blur-sm hover:bg-forest sm:right-6"
      />

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Фото {index + 1} з {slideCount}: {STUDIO_SLIDES[index]?.alt}
      </p>

      <div className="absolute inset-x-0 bottom-5 z-10 flex items-center justify-center gap-2">
        {STUDIO_SLIDES.map((slide, slideIdx) => {
          const isActive = slideIdx === index;
          return (
            <Button
              key={slide.image}
              type="button"
              variant="ghost"
              aria-label={`Показати фото студії ${slideIdx + 1}`}
              aria-current={isActive ? 'true' : undefined}
              onClick={() => api?.scrollTo(slideIdx)}
              className={`relative h-1.5 min-h-0 rounded-full border-0 p-0 transition-[width,background-color] duration-200 ${
                isActive ? 'w-10 bg-linen' : 'w-2 bg-linen/50 hover:bg-linen/80'
              }`}
            />
          );
        })}
      </div>
    </Carousel>
  );
}
