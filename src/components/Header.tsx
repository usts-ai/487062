import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Explorer', href: '#explorer' },
  { label: 'Catégories', href: '#categories' },
  { label: 'Comment ça marche', href: '#comment' },
  { label: 'Vendre', href: '#vendre' },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <span
            className={`text-2xl sm:text-3xl font-bold tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-[#E60023]' : 'text-white'
            }`}
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Fripera
          </span>
          <span
            className={`hidden sm:inline text-[10px] uppercase tracking-[0.2em] font-medium transition-colors duration-300 ${
              scrolled ? 'text-[#333]' : 'text-white/70'
            }`}
          >
            Seconde main
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-sm font-medium tracking-wide transition-colors duration-300 group ${
                scrolled ? 'text-[#1a1a1a] hover:text-[#E60023]' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#E60023] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            className={`px-4 py-2 text-sm font-medium transition-colors duration-300 ${
              scrolled ? 'text-[#1a1a1a] hover:text-[#E60023]' : 'text-white hover:text-white/80'
            }`}
          >
            Connexion
          </button>
          <button
            type="button"
            className="px-5 py-2.5 bg-[#E60023] text-white text-sm font-semibold rounded-full hover:bg-[#c4001c] transition-all duration-300 hover:scale-105 active:scale-95"
          >
            S&apos;inscrire
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          aria-label="Menu"
        >
          <span
            className={`block w-6 h-0.5 transition-all duration-300 ${
              scrolled ? 'bg-[#1a1a1a]' : 'bg-white'
            } ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
          />
          <span
            className={`block w-6 h-0.5 transition-all duration-300 ${
              scrolled ? 'bg-[#1a1a1a]' : 'bg-white'
            } ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block w-6 h-0.5 transition-all duration-300 ${
              scrolled ? 'bg-[#1a1a1a]' : 'bg-white'
            } ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-[#1a1a1a] text-lg font-medium hover:text-[#E60023] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
                <button type="button" className="text-[#1a1a1a] text-left font-medium">
                  Connexion
                </button>
                <button
                  type="button"
                  className="w-full py-3 bg-[#E60023] text-white font-semibold rounded-full"
                >
                  S&apos;inscrire
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
