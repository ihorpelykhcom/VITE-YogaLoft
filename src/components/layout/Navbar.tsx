import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { NAV_LINKS } from '../../data';
import { ActionLink } from '../ui/ActionLink';
import { BrandMark } from '../ui/Icons';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';

export function Navbar({ onHero = false }: { onHero?: boolean }) {
  const { pathname, hash } = useLocation();
  const routeKey = `${pathname}${hash}`;
  const [scrolled, setScrolled] = useState(false);
  const [menuState, setMenuState] = useState({ pathname: '', open: false });
  const menuOpen = menuState.pathname === routeKey && menuState.open;

  useEffect(() => {
    const syncScroll = () => {
      setScrolled(!onHero || window.scrollY > 36);
    };
    syncScroll();
    if (!onHero) return;
    window.addEventListener('scroll', syncScroll, { passive: true });
    return () => window.removeEventListener('scroll', syncScroll);
  }, [onHero]);

  const closeMenu = () => setMenuState({ pathname: routeKey, open: false });
  const isTransparentHero = onHero && !scrolled && !menuOpen;
  const focusOutline = isTransparentHero
    ? 'focus-visible:outline-linen'
    : 'focus-visible:outline-forest';

  return (
    <header className="fixed inset-x-0 top-0 z-40 pt-3 sm:pt-4 pointer-events-none">
      <div className="yg-container">
      <div
        className={`pointer-events-auto w-full h-16 px-4 sm:px-6 rounded-2xl flex items-center justify-between gap-6 transition-all duration-200 ease-out ${
          isTransparentHero
            ? 'bg-transparent border border-transparent text-linen'
            : 'bg-linen/94 backdrop-blur-md border border-border shadow-sm text-forest'
        }`}
      >
        <Link
          aria-label="YogaLoft — на головну"
          to="/"
          onClick={closeMenu}
          className={`text-inherit no-underline inline-flex items-center gap-2.5 font-serif font-medium text-2xl leading-none tracking-tight whitespace-nowrap focus-visible:outline-2 ${focusOutline} focus-visible:outline-offset-4`}
        >
          <BrandMark inverted={isTransparentHero} className="size-7 shrink-0" />
          <span>YogaLoft</span>
        </Link>

        <nav
          aria-label="Головна навігація"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const isCurrent =
              item.match &&
              !hash &&
              (pathname === item.match ||
                pathname.startsWith(`${item.match}/`));

            return (
              <Link
                key={item.label}
                aria-current={isCurrent ? 'page' : undefined}
                to={item.to}
                onClick={closeMenu}
                className={`px-3.5 py-2 rounded-full text-sm font-medium no-underline transition-colors duration-150 focus-visible:outline-2 ${focusOutline} focus-visible:outline-offset-2 ${
                  isCurrent
                    ? isTransparentHero
                      ? 'bg-white/15 text-linen'
                      : 'bg-sand text-forest'
                    : isTransparentHero
                      ? 'text-linen/90 hover:text-linen hover:bg-white/10'
                      : 'text-stone hover:text-forest hover:bg-sand/70'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <ActionLink
            to="/contact"
            variant={isTransparentHero ? 'light' : 'primary'}
            onClick={closeMenu}
            className="min-h-10 px-5 py-2 text-sm"
          >
            Записатися
          </ActionLink>
        </div>

        <Sheet
          open={menuOpen}
          onOpenChange={(open) => setMenuState({ pathname: routeKey, open })}
        >
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}
              className={`size-10 rounded-full border lg:hidden ${
                isTransparentHero
                  ? 'border-linen/35 bg-forest/30 text-linen hover:bg-forest/50'
                  : 'border-border bg-white text-forest hover:bg-sand'
              }`}
            >
              <Menu className="size-5" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[min(86vw,22rem)] border-l border-border bg-linen p-6 text-forest lg:hidden"
          >
            <SheetHeader className="border-b border-border pb-4">
              <SheetTitle className="font-serif text-xl font-medium text-heading">
                Навігація
              </SheetTitle>
            </SheetHeader>
            <nav
              aria-label="Мобільна навігація"
              className="mt-4 flex flex-col divide-y divide-border"
            >
              {NAV_LINKS.map((item) => {
                const isCurrent =
                  item.match &&
                  !hash &&
                  (pathname === item.match ||
                    pathname.startsWith(`${item.match}/`));
                return (
                  <Link
                    key={item.label}
                    aria-current={isCurrent ? 'page' : undefined}
                    to={item.to}
                    onClick={closeMenu}
                    className={`py-3.5 text-base no-underline transition-colors ${
                      isCurrent
                        ? 'font-semibold text-forest'
                        : 'text-stone hover:text-forest'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-auto pt-6">
              <ActionLink
                to="/contact"
                variant="primary"
                onClick={closeMenu}
                className="w-full"
              >
                Записатися
              </ActionLink>
            </div>
          </SheetContent>
        </Sheet>
      </div>
      </div>
    </header>
  );
}
