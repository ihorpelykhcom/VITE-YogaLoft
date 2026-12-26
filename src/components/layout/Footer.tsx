import { Camera, MessageCircle, Music2, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  STUDIO_HOURS_SUMMARY,
  STUDIO_MAPS_URL,
  FOOTER_EXPLORE_LINKS,
  FOOTER_STUDIO_LINKS,
  SOCIAL_LINKS,
} from '../../data';
import { BrandMark } from '../ui/Icons';

const FOOTER_LINK_CLASSES =
  'text-oat/85 no-underline block text-sm lg:text-[15px] leading-relaxed mb-2.5 w-fit transition-colors duration-150 hover:text-linen hover:underline underline-offset-4';

const FOOTER_HEADING_CLASSES =
  'm-0 font-serif font-medium text-linen text-xl mb-4';

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; to: string }[];
}) {
  return (
    <div>
      <h2 className={FOOTER_HEADING_CLASSES}>{title}</h2>
      {links.map((item) => (
        <Link key={item.label} to={item.to} className={FOOTER_LINK_CLASSES}>
          {item.label}
        </Link>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer
      className="text-oat pt-16 pb-8 sm:pt-20 rounded-t-[32px] sm:rounded-t-[40px] overflow-hidden mt-8"
      style={{
        backgroundImage:
          "linear-gradient(rgba(31, 20, 25, 0.72), rgba(31, 20, 25, 0.84)), url('/assets/layout/footer-meditation-silhouette.webp')",
        backgroundPosition: 'center',
        backgroundSize: 'cover',
      }}
    >
      <div className="wide">
        <div className="grid grid-cols-2 md:grid-cols-[1.4fr_0.8fr_0.9fr_1.1fr] gap-x-8 gap-y-10 items-start">
          <div className="col-span-2 md:col-span-1">
            <Link
              to="/"
              className="text-linen no-underline inline-flex items-center gap-2.5 font-serif font-medium text-2xl leading-none tracking-tight whitespace-nowrap"
            >
              <BrandMark inverted className="block size-7 shrink-0" />
              <span>YogaLoft</span>
            </Link>

            <p className="my-5 text-sm lg:text-[15px] leading-relaxed max-w-xs text-oat/85">
              Йога в групах до 8 осіб у студії у Фіцрої або в м’якій онлайн-трансляції вдома.
            </p>

            <div className="flex gap-2.5">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  aria-label={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-oat no-underline grid place-items-center border border-oat/25 size-10 rounded-full transition-colors duration-150 hover:bg-linen hover:text-forest hover:border-linen"
                >
                  {item.glyph === 'instagram' ? (
                    <Camera size={17} />
                  ) : item.glyph === 'facebook' ? (
                    <UsersRound size={17} />
                  ) : item.glyph === 'tiktok' ? (
                    <Music2 size={17} />
                  ) : (
                    <MessageCircle size={17} />
                  )}
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Навігація" links={FOOTER_EXPLORE_LINKS} />
          <FooterColumn title="Студія" links={FOOTER_STUDIO_LINKS} />

          <div className="col-span-2 md:col-span-1">
            <h2 className={FOOTER_HEADING_CLASSES}>Завітайте</h2>
            <a
              href={STUDIO_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className={FOOTER_LINK_CLASSES}
            >
              вул. Ґертруд, 41,
              <br />
              Фіцрой VIC 3065
            </a>
            <span className={`${FOOTER_LINK_CLASSES} tabular-nums`}>
              {CONTACT_PHONE_DISPLAY}
            </span>
            <span className={FOOTER_LINK_CLASSES}>{CONTACT_EMAIL}</span>
            <p className="m-0 mt-3 text-xs text-oat/65 leading-relaxed whitespace-pre-line tabular-nums">
              {STUDIO_HOURS_SUMMARY}
            </p>
          </div>
        </div>

        <Link
          aria-label="YogaLoft — на головну"
          to="/"
          className="text-linen no-underline font-serif text-[15vw] lg:text-[clamp(6rem,11vw,12rem)] font-normal leading-none tracking-[-0.03em] opacity-20 block text-center my-10 sm:my-14 overflow-hidden transition-opacity duration-200 hover:opacity-35"
        >
          yogaloft
        </Link>

        <div className="border-t border-oat/20 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-oat/70">
          <p className="m-0">© 2026 Студія YogaLoft. Усі права захищено.</p>
          <Link
            to="/privacy"
            className="text-inherit no-underline hover:underline underline-offset-4"
          >
            Політика конфіденційності
          </Link>
        </div>
      </div>
    </footer>
  );
}
