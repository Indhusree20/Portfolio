import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sectionIds = useMemo(() => NAVIGATION_ITEMS.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-2.5 bg-[#080D1A]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-black/25'
          : 'py-4 bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2.5 shrink-0"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6] via-[#8B5CF6] to-[#22D3EE] p-[1.5px] shadow-md shadow-[#3B82F6]/20">
            <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#080D1A] text-xs font-bold tracking-wider text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors">
              {PERSONAL_INFO.initials}
            </span>
          </span>
          <div className="leading-none">
            <span className="block font-display text-sm sm:text-base font-semibold tracking-tight text-[#F8FAFC]">
              {PERSONAL_INFO.name}
            </span>
            <span className="hidden sm:block text-[11px] text-[#94A3B8] mt-0.5">
              AI &amp; DS · Full-Stack
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1 rounded-full bg-[#101A2D]/75 backdrop-blur-md border border-slate-800/90 px-2 py-1.5">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-colors duration-200 block ${
                    isActive
                      ? 'text-[#F8FAFC]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#3B82F6]/25 via-[#8B5CF6]/20 to-[#22D3EE]/20 border border-[#3B82F6]/40 -z-10"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#F8FAFC] bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] hover:from-[#2563EB] hover:to-[#7C3AED] shadow-md shadow-[#3B82F6]/20 transition-all duration-200 hover:-translate-y-0.5"
          >
            Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#101A2D]/90 border border-slate-700/70 text-[#F8FAFC] hover:border-[#3B82F6]/60 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-4 mt-2 rounded-2xl glass-navy border border-slate-700/70 p-4 shadow-2xl"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#3B82F6]/20 text-[#22D3EE] border border-[#3B82F6]/40'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/50'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
