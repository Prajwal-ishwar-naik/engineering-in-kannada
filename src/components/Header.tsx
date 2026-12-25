import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { NAV } from "../lib/nav";
import { Logo } from "./Logo";
import { TranslateToggle } from "./TranslateToggle";
import { useUIStore } from "../store/ui";
import { useProgressStore } from "../store/progress";
import { cn } from "../lib/cn";

export function Header() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const openSearch = useUIStore((s) => s.setSearchOpen);
  const savedCount = useProgressStore((s) => s.starredVideos.length);
  // Detected after mount so the prerendered HTML and first client render match.
  const [isMac, setIsMac] = useState(false);
  useEffect(() => setIsMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div
        className={cn(
          "container-page flex h-16 items-center justify-between gap-2 rounded-2xl border transition-all duration-300 sm:h-[68px] sm:gap-4",
          scrolled || menuOpen
            ? "glass-panel shadow-[0_12px_40px_-12px_rgba(0,0,0,0.85),0_0_24px_-12px_rgba(0,240,255,0.22)]"
            : "border-white/[0.06] bg-[#0F111A]/45 backdrop-blur-md"
        )}
      >
        <Logo />

        <nav
          className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#050508]/60 p-1 backdrop-blur-md lg:flex"
          aria-label="Main"
        >
          {NAV.map(({ to, label, match }) => {
            const active = match(pathname);
            return (
              <NavLink
                key={to}
                to={to}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                  active ? "text-white" : "text-ink-muted hover:text-white"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/90 to-secondary/90 shadow-glow"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center">
                  {label}
                  {to === "/learning" && savedCount > 0 && !active && (
                    <span className="ml-1.5 rounded-full bg-primary/15 px-1.5 text-[10px] font-bold text-primary">
                      {savedCount}
                    </span>
                  )}
                </span>
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          {/* On the narrowest phones this moves into the menu to make room for the logo. */}
          <TranslateToggle className="hidden min-[360px]:flex" />
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            onClick={() => openSearch(true)}
            className="group flex h-9 items-center gap-2 rounded-full border border-white/[0.08] bg-[#0F111A]/80 pl-3 pr-2 text-sm text-ink-muted transition hover:border-primary/40 hover:text-white"
            aria-label="Search"
          >
            <Search className="h-4 w-4 transition-transform duration-200 group-hover:scale-110 group-hover:text-primary" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded-md border border-white/[0.1] bg-white/[0.05] px-1.5 py-0.5 font-sans text-[10px] font-semibold text-ink-muted sm:inline">
              {isMac ? "⌘" : "Ctrl"} K
            </kbd>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="icon-btn lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="container-page glass-panel mt-2 overflow-hidden rounded-2xl p-3 shadow-2xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              <div className="col-span-2 min-[360px]:hidden">
                <TranslateToggle showLabel className="h-11 w-full justify-center rounded-xl" />
              </div>
              {NAV.map(({ to, label, icon: Icon, match }) => {
                const active = match(pathname);
                return (
                  <NavLink
                    key={to}
                    to={to}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition",
                      active
                        ? "border-primary/50 bg-gradient-to-r from-primary/20 to-secondary/20 text-white shadow-glow"
                        : "border-white/[0.08] bg-white/[0.03] text-ink-muted hover:border-primary/30 hover:text-white"
                    )}
                  >
                    <Icon className={cn("h-4 w-4", active && "text-primary")} />
                    {label}
                  </NavLink>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
