import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks, player } from '../data/mockData';

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-sky-100/60'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => scrollTo('accueil')}
          className="group flex items-center gap-2"
        >
          <motion.span
            whileHover={{ rotate: 12, scale: 1.08 }}
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#87CEFA] to-[#66BB6A] text-lg font-bold text-white shadow-md"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            Q
          </motion.span>
          <span
            className="text-lg font-bold tracking-tight text-[#1a3a4a] sm:text-xl"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            QuestEdu
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <motion.button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              whileHover={{ y: -2 }}
              className="relative px-4 py-2 text-sm font-semibold text-[#1a3a4a]/80 transition-colors hover:text-[#1a3a4a]"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              {link.label}
              <motion.span
                className="absolute bottom-1 left-4 right-4 h-0.5 origin-left rounded-full bg-[#FFD700]"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.25 }}
              />
            </motion.button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="hidden items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 shadow-sm ring-1 ring-[#87CEFA]/40 sm:flex"
          >
            <img
              src={player.avatar}
              alt={player.name}
              className="h-7 w-7 rounded-full object-cover"
            />
            <span
              className="text-xs font-bold text-[#1a3a4a]"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Niv. {player.level}
            </span>
            <span className="rounded-full bg-[#FFD700]/30 px-2 py-0.5 text-[10px] font-extrabold text-[#8a6d00]">
              {player.xp} XP
            </span>
          </motion.div>

          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl bg-white/80 shadow-sm ring-1 ring-[#87CEFA]/30 md:hidden"
          >
            <motion.span
              animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-5 bg-[#1a3a4a]"
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              className="block h-0.5 w-5 bg-[#1a3a4a]"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-5 bg-[#1a3a4a]"
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[#87CEFA]/20 bg-white/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => scrollTo(link.id)}
                  className="rounded-xl px-4 py-3 text-left text-base font-bold text-[#1a3a4a] hover:bg-[#87CEFA]/15"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
