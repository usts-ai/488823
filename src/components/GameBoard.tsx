import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Level, levels, player } from '../data/mockData';

const pathD =
  'M 18 82 C 28 76, 36 72, 42 70 C 52 66, 60 76, 68 78 C 74 80, 78 68, 82 58 C 86 46, 70 48, 58 46 C 46 44, 38 40, 32 34 C 26 28, 42 22, 52 18 C 62 14, 70 14, 78 12';

const GameBoard: React.FC = () => {
  const [selected, setSelected] = useState<Level | null>(
    levels.find((l) => l.status === 'current') || null
  );

  return (
    <section id="plateau" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#87CEFA33,_transparent_55%),radial-gradient(ellipse_at_bottom,_#66BB6A22,_transparent_50%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-8 text-center sm:mb-12"
        >
          <p
            className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#66BB6A]"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            Plateau virtuel
          </p>
          <h2
            className="text-3xl font-bold text-[#1a3a4a] sm:text-4xl md:text-5xl"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            Ton aventure éducative
          </h2>
          <p
            className="mx-auto mt-3 max-w-xl text-sm text-[#1a3a4a]/65 sm:text-base"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            Explore le parcours, débloque des niveaux et fais avancer ton pion
            vers le royaume final.
          </p>
        </motion.div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-sky-200/50 ring-1 ring-white/60"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&q=80')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#87CEFA]/55 via-[#66BB6A]/35 to-[#1a3a4a]/55" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.06%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-70" />

            <div className="relative aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/3]">
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
              >
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="4 3"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: 'easeInOut' }}
                />
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke="#FFD700"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 0.55 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2.2, delay: 0.2, ease: 'easeInOut' }}
                />
              </svg>

              {levels.map((level, i) => {
                const isCurrent = level.status === 'current';
                const isLocked = level.status === 'locked';
                const isDone = level.status === 'completed';

                return (
                  <motion.button
                    key={level.id}
                    type="button"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 220 }}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelected(level)}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${level.x}%`, top: `${level.y}%` }}
                  >
                    <span
                      className={`relative flex h-11 w-11 items-center justify-center rounded-full text-sm font-extrabold shadow-lg sm:h-14 sm:w-14 sm:text-base ${
                        isDone
                          ? 'bg-[#66BB6A] text-white'
                          : isCurrent
                          ? 'bg-[#FFD700] text-[#1a3a4a] ring-4 ring-white/70'
                          : 'bg-white/40 text-white/80 backdrop-blur-sm'
                      }`}
                      style={{ fontFamily: 'Fredoka, sans-serif' }}
                    >
                      {isDone ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : isLocked ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M17 8h-1V6a4 4 0 10-8 0v2H7a2 2 0 00-2 2v8a2 2 0 002 2h10a2 2 0 002-2v-8a2 2 0 00-2-2zm-7-2a2 2 0 114 0v2h-4V6zm7 12H7v-8h10v8z" />
                        </svg>
                      ) : (
                        level.id
                      )}
                      {isCurrent && (
                        <motion.span
                          className="absolute inset-0 rounded-full ring-2 ring-[#FFD700]"
                          animate={{ scale: [1, 1.35, 1], opacity: [0.8, 0, 0.8] }}
                          transition={{ duration: 1.8, repeat: Infinity }}
                        />
                      )}
                    </span>
                  </motion.button>
                );
              })}

              <motion.div
                className="absolute z-20 -translate-x-1/2 -translate-y-[120%]"
                style={{ left: '58%', top: '46%' }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="relative">
                  <img
                    src={player.avatar}
                    alt="Pion joueur"
                    className="h-12 w-12 rounded-full border-4 border-[#FFD700] object-cover shadow-xl sm:h-14 sm:w-14"
                  />
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#1a3a4a] px-2 py-0.5 text-[9px] font-bold text-[#FFD700]">
                    TOI
                  </span>
                </div>
              </motion.div>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-2xl bg-white/20 px-3 py-2 backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-4">
                <span
                  className="text-xs font-bold text-white sm:text-sm"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  Carte de progression
                </span>
                <span
                  className="rounded-full bg-[#FFD700] px-3 py-1 text-[10px] font-extrabold text-[#1a3a4a] sm:text-xs"
                  style={{ fontFamily: 'Fredoka, sans-serif' }}
                >
                  55% exploré
                </span>
              </div>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            {selected && (
              <motion.aside
                key={selected.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.35 }}
                className="rounded-[2rem] bg-white p-5 shadow-xl shadow-sky-100/80 ring-1 ring-[#87CEFA]/25 sm:p-6"
              >
                <div
                  className="mb-4 inline-flex rounded-full px-3 py-1 text-xs font-extrabold"
                  style={{
                    backgroundColor: `${selected.color}33`,
                    color: '#1a3a4a',
                    fontFamily: 'Fredoka, sans-serif',
                  }}
                >
                  Niveau {selected.id} ·{' '}
                  {selected.status === 'completed'
                    ? 'Terminé'
                    : selected.status === 'current'
                    ? 'En cours'
                    : 'Verrouillé'}
                </div>
                <h3
                  className="text-2xl font-bold text-[#1a3a4a]"
                  style={{ fontFamily: 'Fredoka, sans-serif' }}
                >
                  {selected.title}
                </h3>
                <p
                  className="mt-1 text-sm text-[#1a3a4a]/60"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  {selected.subtitle}
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between rounded-2xl bg-[#F5FBFF] px-4 py-3">
                    <span
                      className="text-sm font-semibold text-[#1a3a4a]/70"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      Gain XP
                    </span>
                    <span
                      className="font-extrabold text-[#66BB6A]"
                      style={{ fontFamily: 'Fredoka, sans-serif' }}
                    >
                      +{selected.xp}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-[#FFFBEF] px-4 py-3">
                    <span
                      className="text-sm font-semibold text-[#1a3a4a]/70"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      Récompense
                    </span>
                    <span
                      className="font-extrabold text-[#8a6d00]"
                      style={{ fontFamily: 'Fredoka, sans-serif' }}
                    >
                      {selected.reward}
                    </span>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={selected.status === 'locked'}
                  className={`mt-6 w-full rounded-2xl py-3.5 text-sm font-extrabold shadow-lg transition ${
                    selected.status === 'locked'
                      ? 'cursor-not-allowed bg-slate-200 text-slate-400'
                      : selected.status === 'current'
                      ? 'bg-gradient-to-r from-[#FFD700] to-[#66BB6A] text-[#1a3a4a]'
                      : 'bg-[#87CEFA] text-[#1a3a4a]'
                  }`}
                  style={{ fontFamily: 'Fredoka, sans-serif' }}
                >
                  {selected.status === 'locked'
                    ? 'Niveau verrouillé'
                    : selected.status === 'current'
                    ? 'Continuer le défi'
                    : 'Rejouer'}
                </motion.button>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default GameBoard;
