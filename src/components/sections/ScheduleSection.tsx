import { Link } from 'react-router-dom';
import { WEEKLY_SCHEDULE } from '../../data';
import { SectionHeading } from '../ui/SectionHeading';

export function ScheduleSection() {
  return (
    <section id="schedule" className="section">
      <div className="yg-container">
        <div className="flex flex-col sm:flex-row justify-between gap-6 items-start sm:items-end mb-10 sm:mb-12">
          <SectionHeading
            eyebrow="Тижневий розклад"
            title="Ритм на кожен тиждень."
          />
          <p className="m-0 sm:max-w-xs text-sm sm:text-base leading-relaxed text-stone">
            Оберіть практику за темпом і досвідом — тривалість та рівень вказані біля кожного
            заняття.
          </p>
        </div>

        <div className="bg-white border border-border rounded-2xl overflow-hidden divide-y divide-border">
          {WEEKLY_SCHEDULE.map((row) => (
            <Link
              key={row.day}
              to={`/classes/${row.slug}`}
              className="text-inherit no-underline grid grid-cols-2 md:grid-cols-[1.1fr_1.1fr_0.9fr_1fr] items-center gap-3 md:gap-6 min-h-20 p-5 sm:px-7 transition-colors duration-150 hover:bg-sand/60 focus-visible:outline-2 focus-visible:outline-forest focus-visible:outline-offset-[-2px]"
            >
              <strong className="font-serif text-2xl font-medium text-heading">
                {row.day}
              </strong>
              <span className="text-sm sm:text-base text-forest font-medium">
                {row.classTitle}
              </span>
              <span className="text-xs sm:text-sm text-terracotta font-medium col-start-1 row-start-2 md:col-auto md:row-auto">
                {row.badge}
              </span>
              <span className="text-xs sm:text-sm text-stone tabular-nums text-left md:text-right col-start-2 row-start-2 md:col-auto md:row-auto">
                {row.time}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
