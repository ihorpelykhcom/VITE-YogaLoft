import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

interface LayoutProps {
  children: React.ReactNode;
  onHero?: boolean;
  title?: string;
}

export function Layout({ children, onHero = false, title }: LayoutProps) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a
        href="#main"
        className="text-linen no-underline fixed -top-24 left-5 z-50 bg-forest px-5 py-3 rounded-xl transition-[color,background-color,border-color,opacity,box-shadow] duration-200 ease-out focus:top-3 focus-visible:outline-2 focus-visible:outline-forest focus-visible:outline-offset-4"
      >
        Перейти до основного вмісту
      </a>
      <Navbar onHero={onHero} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
