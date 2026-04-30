import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ewsLogo from '@/assets/ews-logo.png';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onContactClick?: () => void;
}

const navLinks = [
  { href: '#mission', label: 'Mission' },
  { href: '#solutions', label: 'Solutions' },
  { href: '#products', label: 'Products' },
  { href: '#bioelite', label: 'Bio Elite' },
  { href: '#zytonic', label: 'Zytonic' },
  { href: '#franchise', label: 'Franchise' },
];

export function Navbar({ onContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleContactClick = () => {
    setMobileOpen(false);
    onContactClick?.();
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-full z-40 px-4 sm:px-6 py-3 flex items-center justify-between"
      >
        <a href="#" className="flex items-center gap-3 group">
          <img
            src={ewsLogo}
            alt="EWS — Everpure Water Solutions"
            className="h-14 w-auto object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_0_18px_rgba(0,212,255,0.45)]"
            draggable={false}
          />
          <span className="hidden sm:inline text-base font-bold tracking-[0.18em] text-white/90">
            EVERPURE
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`hover:text-white transition-colors ${link.href === '#zytonic' ? 'hover:text-emerald-300' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Contact button */}
          <button
            onClick={handleContactClick}
            className="px-5 py-2.5 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white hover:text-black transition-colors backdrop-blur-md bg-white/5 magnetic min-h-[44px]"
          >
            Contact Us
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-11 h-11 rounded-full border border-white/15 bg-white/5 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white hover:border-white/30 transition-all"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile nav drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[72px] left-0 right-0 z-[39] md:hidden
              bg-black/90 backdrop-blur-2xl border-b border-white/10
              px-6 py-6 flex flex-col gap-1"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                className="py-3 px-4 rounded-xl text-base font-medium text-white/70 hover:text-white hover:bg-white/5 transition-all min-h-[44px] flex items-center"
              >
                {link.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
