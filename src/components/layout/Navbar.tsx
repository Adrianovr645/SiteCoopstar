import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X, Zap } from 'lucide-react';
import { NAV_LINKS, COMPANY } from '../../data/content';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <button
            onClick={() => handleNav('#inicio')}
            className="flex items-center gap-2 group"
            aria-label="Ir para o início"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-sky-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-white tracking-tight">
              Coopstar <span className="text-sky-400">Express</span>
            </span>
          </button>

          {/* Nav desktop */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navegação principal">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href.replace('#', '');
              return (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-sky-400 bg-sky-400/10'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* CTA phone + hamburger */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${COMPANY.phone1.replace(/\D/g, '')}`}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-500 text-white text-sm font-semibold hover:bg-accent-600 transition-all duration-200 shadow-lg shadow-accent-500/25 active:scale-95"
              aria-label={`Ligar para ${COMPANY.phone1}`}
            >
              <Phone className="w-4 h-4" />
              {COMPANY.phone1}
            </a>

            <button
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/50"
          >
            <nav className="px-4 pt-2 pb-4 flex flex-col gap-1" aria-label="Navegação mobile">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="w-full text-left px-4 py-3 rounded-lg text-slate-200 font-medium hover:text-white hover:bg-slate-700/60 transition-all duration-150"
                >
                  {link.label}
                </button>
              ))}
              <a
                href={`tel:${COMPANY.phone1.replace(/\D/g, '')}`}
                className="flex items-center gap-2 mt-2 px-4 py-3 rounded-lg bg-accent-500 text-white font-semibold hover:bg-accent-600 transition-all"
              >
                <Phone className="w-4 h-4" />
                {COMPANY.phone1}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
