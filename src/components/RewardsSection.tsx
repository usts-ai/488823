import React from 'react';
import { motion } from 'framer-motion';
import { rewards } from '../data/mockData';

const RewardsSection: React.FC = () => {
  return (
    <section id="recompenses" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#FFD700]/10 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p
            className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFD700]"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            Récompenses
          </p>
          <h2
            className="text-3xl font-bold text-[#1a3a4a] sm:text-4xl"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            Collection de trophées
          </h2>
          <p
            className="mx-auto mt-3 max-w-lg text-sm text-[#1a3a4a]/60"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            Chaque défi réussi débloque un objet unique pour personnaliser ton
            parcours.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rewards.map((reward, i) => (
            <motion.article
              key={reward.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group relative overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ${
                reward.unlocked
                  ? 'ring-[#66BB6A]/30 shadow-green-100/60'
                  : 'ring-slate-200 opacity-80'
              }`}
            >
              <div className="relative h-36 overflow-hidden sm:h-40">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  src={reward.image}
                  alt={reward.name}
                  className={`h-full w-full object-cover ${
                    reward.unlocked ? '' : 'grayscale'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a3a4a]/70 to-transparent" />
                <span
                  className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-extrabold ${
                    reward.unlocked
                      ? 'bg-[#66BB6A] text-white'
                      : 'bg-white/80 text-[#1a3a4a]/60'
                  }`}
                  style={{ fontFamily: 'Fredoka, sans-serif' }}
                >
                  {reward.unlocked ? 'Débloqué' : 'À venir'}
                </span>
              </div>
              <div className="p-4">
                <h3
                  className="text-lg font-bold text-[#1a3a4a]"
                  style={{ fontFamily: 'Fredoka, sans-serif' }}
                >
                  {reward.name}
                </h3>
                <p
                  className="mt-1 text-xs text-[#1a3a4a]/55 sm:text-sm"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  {reward.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RewardsSection;
