import React from 'react';
import { motion } from 'framer-motion';
import { player, stats } from '../data/mockData';

const ProgressSection: React.FC = () => {
  const progress = Math.round((player.xp / player.xpMax) * 100);

  return (
    <section id="progression" className="relative scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p
            className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#87CEFA]"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            Carte de progression
          </p>
          <h2
            className="text-3xl font-bold text-[#1a3a4a] sm:text-4xl"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            Ta montée en niveau
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="rounded-3xl bg-white p-5 shadow-lg shadow-sky-100/70 ring-1 ring-[#87CEFA]/20"
            >
              <div
                className="mb-3 h-1.5 w-10 rounded-full"
                style={{ backgroundColor: stat.accent }}
              />
              <p
                className="text-xs font-bold uppercase tracking-wider text-[#1a3a4a]/45"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                {stat.label}
              </p>
              <p
                className="mt-1 text-3xl font-bold text-[#1a3a4a]"
                style={{ fontFamily: 'Fredoka, sans-serif' }}
              >
                {stat.value}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#87CEFA]/25 via-white to-[#66BB6A]/20 p-6 shadow-xl ring-1 ring-white sm:p-8"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <motion.img
                whileHover={{ rotate: 6 }}
                src={player.avatar}
                alt={player.name}
                className="h-16 w-16 rounded-2xl object-cover shadow-md ring-4 ring-[#FFD700]/50 sm:h-20 sm:w-20"
              />
              <div>
                <h3
                  className="text-xl font-bold text-[#1a3a4a] sm:text-2xl"
                  style={{ fontFamily: 'Fredoka, sans-serif' }}
                >
                  {player.name}
                </h3>
                <p
                  className="text-sm text-[#1a3a4a]/60"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  Niveau {player.level} · Série de {player.streak} jours
                </p>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <p
                className="text-sm font-bold text-[#1a3a4a]/55"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                Expérience
              </p>
              <p
                className="text-2xl font-extrabold text-[#1a3a4a]"
                style={{ fontFamily: 'Fredoka, sans-serif' }}
              >
                {player.xp}{' '}
                <span className="text-base font-semibold text-[#1a3a4a]/40">
                  / {player.xpMax} XP
                </span>
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex justify-between text-xs font-bold text-[#1a3a4a]/50">
              <span style={{ fontFamily: 'Nunito, sans-serif' }}>Progression</span>
              <span style={{ fontFamily: 'Fredoka, sans-serif' }}>{progress}%</span>
            </div>
            <div className="h-4 overflow-hidden rounded-full bg-white/80 shadow-inner">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#87CEFA] via-[#66BB6A] to-[#FFD700]"
                initial={{ width: 0 }}
                whileInView={{ width: `${progress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-7 gap-1.5 sm:gap-3">
            {[
              { label: 'Lun', h: 40 },
              { label: 'Mar', h: 65 },
              { label: 'Mer', h: 50 },
              { label: 'Jeu', h: 80 },
              { label: 'Ven', h: 70 },
              { label: 'Sam', h: 95 },
              { label: 'Dim', h: 55 },
            ].map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, scaleY: 0 }}
                whileInView={{ opacity: 1, scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i }}
                className="flex flex-col items-center gap-2"
                style={{ originY: 1 }}
              >
                <div className="flex h-24 w-full items-end justify-center rounded-xl bg-white/50 px-1 py-2 sm:h-36 sm:rounded-2xl sm:px-2">
                  <motion.div
                    whileHover={{ scaleY: 1.08 }}
                    className="w-full max-w-[36px] rounded-lg bg-gradient-to-t from-[#66BB6A] to-[#87CEFA] shadow-md sm:rounded-xl"
                    style={{ height: `${d.h}%` }}
                  />
                </div>
                <span
                  className="text-[9px] font-bold text-[#1a3a4a]/50 sm:text-xs"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  {d.label}
                </span>
              </motion.div>
            ))}
          </div>
          <p
            className="mt-4 text-center text-xs text-[#1a3a4a]/45 sm:text-sm"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            Activité hebdomadaire — minutes d&apos;apprentissage
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgressSection;
