import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { player } from '../data/mockData';

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  const scrollToPlateau = () => {
    const el = document.getElementById('plateau');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
    >
      <motion.div style={{ y: yBg }} className="absolute inset-0 scale-110">
        <img
          src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600&q=80"
          alt="Apprentissage ludique"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#87CEFA]/75 via-[#66BB6A]/55 to-[#F5FBFF]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#FFD70055,transparent_40%)]" />
      </motion.div>

      <motion.div
        style={{ opacity, y: textY }}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 text-xs font-extrabold text-[#1a3a4a] shadow-md backdrop-blur-sm"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#66BB6A]" />
            Application éducative gamifiée
          </motion.span>

          <h1
            className="text-4xl font-bold leading-[1.05] text-white drop-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ fontFamily: 'Fredoka, sans-serif' }}
          >
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="block"
            >
              QuestEdu
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="mt-2 block text-2xl text-[#FFF8DC] sm:text-3xl md:text-4xl"
            >
              Apprends. Joue. Progresse.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-5 max-w-md text-base leading-relaxed text-white/90 sm:text-lg"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            Une carte de progression immersive et un plateau virtuel animé pour
            transformer chaque leçon en quête motivante.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <motion.button
              type="button"
              onClick={scrollToPlateau}
              whileHover={{ scale: 1.05, boxShadow: '0 12px 40px rgba(255,215,0,0.45)' }}
              whileTap={{ scale: 0.97 }}
              className="rounded-2xl bg-[#FFD700] px-7 py-3.5 text-sm font-extrabold text-[#1a3a4a] shadow-lg"
              style={{ fontFamily: 'Fredoka, sans-serif' }}
            >
              Explorer le plateau
            </motion.button>
            <motion.button
              type="button"
              onClick={() =>
                document
                  .getElementById('progression')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-2xl bg-white/25 px-7 py-3.5 text-sm font-extrabold text-white ring-1 ring-white/50 backdrop-blur-md"
              style={{ fontFamily: 'Fredoka, sans-serif' }}
            >
              Voir ma progression
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-12 grid max-w-lg grid-cols-3 gap-3 sm:mt-16"
        >
          {[
            { label: 'Niveau', value: `${player.level}` },
            { label: 'XP', value: `${player.xp}` },
            { label: 'Série', value: `${player.streak}j` },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -4 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl bg-white/90 p-3 text-center shadow-lg backdrop-blur-sm sm:p-4"
            >
              <p
                className="text-xl font-extrabold text-[#1a3a4a] sm:text-2xl"
                style={{ fontFamily: 'Fredoka, sans-serif' }}
              >
                {item.value}
              </p>
              <p
                className="text-[10px] font-bold uppercase tracking-wider text-[#1a3a4a]/45 sm:text-xs"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                {item.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border-2 border-white/70 p-1">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
