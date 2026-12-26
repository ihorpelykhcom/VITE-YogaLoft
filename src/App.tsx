import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { useLayoutEffect } from "react";
import {
  animate,
  inView,
  motion,
  MotionConfig,
  useReducedMotion,
} from "motion/react";
import { MotionPressFeedback } from "./components/ui/MotionPressFeedback";
import { AboutPage } from "./pages/AboutPage";
import { ClassDetailPage } from "./pages/ClassDetailPage";
import { ClassesPage } from "./pages/ClassesPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { JournalDetailPage } from "./pages/JournalDetailPage";
import { JournalPage } from "./pages/JournalPage";
import { PrivacyPage } from "./pages/PrivacyPage";

export function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <MotionPressFeedback />
        <MotionScrollReveals />
        <AnimatedRoutes />
      </MotionConfig>
    </BrowserRouter>
  );
}

function MotionScrollReveals() {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const cleanups = Array.from(
      document.querySelectorAll<HTMLElement>("main > section"),
    ).map((section) => {
      let hasEntered = false;

      return inView(
        section,
        () => {
          if (hasEntered) return;
          hasEntered = true;
          animate(
            section,
            prefersReducedMotion
              ? { opacity: [0.9, 1] }
              : { opacity: [0.88, 1], y: [10, 0] },
            {
              duration: prefersReducedMotion ? 0.15 : 0.42,
              ease: [0.22, 1, 0.36, 1],
            },
          );
        },
        { amount: 0.08 },
      );
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname, prefersReducedMotion]);

  return null;
}

function AnimatedRoutes() {
  const { pathname } = useLocation();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/classes" element={<ClassesPage />} />
        <Route path="/classes/:slug" element={<ClassDetailPage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/journal/:slug" element={<JournalDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </motion.div>
  );
}

export default App;
