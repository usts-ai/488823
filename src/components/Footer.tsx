import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  { label: 'Instagram', href: '#' },
  { label: 'TikTok', href: '#' },
  { label: 'YouTube', href: '#' },
  { label: 'LinkedIn', href: '#' },
];

const legal = [
  { label: 'Mentions légales', href: '#' },
  { label: 'Confidentialité', href: '#' },
  { label: 'CGU', href: '#' },
  { label: 'Contact', href: '#' },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-[#1a3a4a] text-white">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[120%] -translate-x-1/2 rounded-[100%] bg-gradient-to-r from-[#87CEFA]/30 via-[#66BB6A]/20 to-[#FFD700]/30 blur-2xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="mb-4 inline-flex items-center gap-2"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#87CEFA] to-[#66BB6A] text-lg font-bold"
                style={{ fontFamily: 'Fredoka, sans-serif' }}
              >
                Q
              </span>
              <span
                className="text-xl font-bold"
                style={{ fontFamily: 'Fredoka, sans-serif' }}
              >
                QuestEdu
              </span>
            </motion.div>
            <p
              className="max-w-xs text-sm leading-relaxed text-white/70"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Apprendre devient une aventure. Progression immersive, plateau
              virtuel et récompenses pour motiver chaque élève.
            </p>
          </div>

          <div>
            <h3
              className="mb-4 text-sm font-extrabold uppercase tracking-widest text-[#FFD700]"
              style={{ fontFamily: 'Fredoka, sans-serif' }}
            >
              Réseaux
            </h3>
            <ul className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <motion.a
                    href={s.href}
                    whileHover={{ y: -4, scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 ring-1 ring-white/15 transition hover:bg-[#87CEFA]/25 hover:ring-[#87CEFA]/50"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    {s.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className="mb-4 text-sm font-extrabold uppercase tracking-widest text-[#FFD700]"
              style={{ fontFamily: 'Fredoka, sans-serif' }}
            >
              Infos
            </h3>
            <ul className="space-y-2">
              {legal.map((l) => (
                <li key={l.label}>
                  <motion.a
                    href={l.href}
                    whileHover={{ x: 6, color: '#FFD700' }}
                    className="inline-block text-sm font-semibold text-white/75"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="my-8 h-px origin-left bg-gradient-to-r from-transparent via-[#87CEFA]/50 to-transparent"
        />

        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p
            className="text-xs text-white/50"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            © 2026 QuestEdu — Refonte UX/UI gamifiée. Tous droits réservés.
          </p>
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            className="text-xs font-bold text-[#66BB6A]"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            Fait pour apprendre en s&apos;amusant
          </motion.span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
