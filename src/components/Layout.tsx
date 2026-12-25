import { lazy, Suspense, useEffect, useRef } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Header } from "./Header";
import { AnnouncementBar } from "./AnnouncementBar";
import { SeoHead } from "./SeoHead";
import { Footer } from "./Footer";
import { Toaster } from "./Toaster";
import { BackToTop } from "./BackToTop";
import { ScrollProgress } from "./ScrollProgress";
import { ClickSpark } from "./MotionPrimitives";
import { useUIStore } from "../store/ui";
import { initAnalytics, pageview } from "../lib/analytics";

const CommandPalette = lazy(() => import("./CommandPalette"));

/** Scroll to top on navigation, or to the element named by the URL hash. */
function useScrollManagement() {
  const { pathname, hash } = useLocation();
  const firstRender = useRef(true);
  useEffect(() => {
    const initial = firstRender.current;
    firstRender.current = false;
    // `/courses` is the home page scrolled to the catalog.
    const id = hash ? decodeURIComponent(hash.slice(1)) : pathname === "/courses" ? "courses" : null;
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    // Routes are lazy, so the target may not exist yet: poll briefly for it.
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById(id);
      if (el || ++tries > 40) {
        clearInterval(timer);
        el?.scrollIntoView({
          behavior: initial ? "auto" : "smooth",
          block: id.startsWith("lesson-") ? "center" : "start",
        });
      }
    }, 50);
    return () => clearInterval(timer);
  }, [pathname, hash]);
}

export function Layout() {
  const location = useLocation();
  const outlet = useOutlet();
  const searchOpen = useUIStore((s) => s.searchOpen);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);
  useScrollManagement();

  useEffect(() => initAnalytics(), []);
  useEffect(() => {
    // Let the page set its title first.
    const t = setTimeout(() => pageview(location.pathname + location.search), 0);
    return () => clearTimeout(t);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(target.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#050508]">
      {/* Ambient futuristic radial gradient blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="ambient-blob absolute -left-32 -top-32 h-[34rem] w-[34rem] rounded-full blur-[130px]"
          style={{ background: "radial-gradient(circle, rgba(0, 240, 255, 0.16), transparent 70%)" }}
        />
        <div
          className="ambient-blob-delayed absolute -right-32 top-1/4 h-[36rem] w-[36rem] rounded-full blur-[140px]"
          style={{ background: "radial-gradient(circle, rgba(112, 0, 255, 0.18), transparent 70%)" }}
        />
      </div>

      <ScrollProgress />
      <ClickSpark />
      <a
        href="#main"
        className="sr-only z-[80] rounded-lg bg-primary px-4 py-2 font-semibold text-dark focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SeoHead />
      <AnnouncementBar />
      <Header />
      <main id="main" className="relative z-10 flex-1">
        <Suspense fallback={<PageFallback />}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {outlet}
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      <Toaster />
      <div id="google_translate_element" className="hidden" aria-hidden="true" />
      {searchOpen && (
        <Suspense fallback={null}>
          <CommandPalette onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}

function PageFallback() {
  return (
    <div className="container-page py-20">
      <div className="skeleton h-10 w-2/3 max-w-md" />
      <div className="skeleton mt-4 h-5 w-full max-w-xl" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="skeleton h-72 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
