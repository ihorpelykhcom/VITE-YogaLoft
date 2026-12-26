interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageIntro({ title, description }: PageIntroProps) {
  return (
    <section className="pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-18">
      <div className="yg-container">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-6 md:gap-12 items-end pb-10 border-b border-border">
          <h1 className="m-0 font-serif font-medium text-heading leading-[1.04] tracking-[-0.025em] text-4xl sm:text-5xl lg:text-[4rem] max-w-3xl">
            {title}
          </h1>
          <p className="m-0 text-base sm:text-lg leading-relaxed text-stone max-w-md md:justify-self-end">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
