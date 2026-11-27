import { useMemo } from "react";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import { FaGamepad, FaBrain, FaCode } from "react-icons/fa";

import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";
import { experiences, projects } from "../constants";

const roles = [
  { label: "Unity Game Dev", Icon: FaGamepad },
  { label: "AI & ML", Icon: FaBrain },
  { label: "C# · Python", Icon: FaCode },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

const Hero = () => {
  // Twinkling sparkles (much lighter than animating hundreds of nodes)
  const sparkles = useMemo(
    () =>
      Array.from({ length: 36 }, () => ({
        size: Math.random() * 2.5 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 4,
        duration: Math.random() * 3 + 2,
      })),
    []
  );

  const stats = [
    { value: `${experiences.length}`, label: "Studios & roles" },
    { value: `${projects.length}+`, label: "Games & projects" },
    { value: "2D/3D", label: "Unity worlds" },
  ];

  return (
    <section className="relative mx-auto h-[100svh] min-h-[760px] w-full overflow-hidden">
      {/* Background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(163,107,242,0.28),transparent_60%),radial-gradient(ellipse_60%_50%_at_10%_80%,rgba(236,79,176,0.22),transparent_60%)]" />
        <div className="bg-grid absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-transparent" />
        {sparkles.map((s, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-neon-pink"
            style={{ width: s.size, height: s.size, left: `${s.x}%`, top: `${s.y}%` }}
            animate={{ opacity: [0.1, 0.9, 0.1], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: s.duration, delay: s.delay, repeat: Infinity }}
          />
        ))}
      </div>

      <ComputersCanvas />

      <div
        className={`pointer-events-none absolute inset-x-0 top-[110px] sm:top-[130px] mx-auto max-w-7xl ${styles.paddingX}`}
      >
        <div className="pointer-events-auto max-w-2xl">
          <motion.div {...fadeUp(0)} className="chip mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Open to new game projects
          </motion.div>

          <motion.h1 {...fadeUp(0.1)} className={styles.heroHeadText}>
            Hi, I&apos;m <span className="text-gradient">Rulpi</span>
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className={`${styles.heroSubText} mt-5 max-w-xl`}>
            I make fun Unity games and design, working on a solid backend for smooth
            experiences!
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-6 flex flex-wrap gap-2">
            {roles.map(({ label, Icon }) => (
              <span key={label} className="chip">
                <Icon className="h-3.5 w-3.5 text-neon-pink" />
                {label}
              </span>
            ))}
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary group">
              View my games
              <HiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn-ghost">
              Let&apos;s talk
            </a>
          </motion.div>
        </div>
      </div>

      {/* Stats strip */}
      <motion.div
        {...fadeUp(0.6)}
        className={`pointer-events-none absolute inset-x-0 bottom-8 mx-auto hidden max-w-7xl lg:block ${styles.paddingX}`}
      >
        <div className="glass pointer-events-auto inline-flex divide-x divide-white/10 !rounded-2xl">
          {stats.map((s) => (
            <div key={s.label} className="px-6 py-4">
              <p className="font-display text-2xl font-bold text-white">{s.value}</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-secondary">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="absolute bottom-8 right-12 hidden lg:block">
        <a href="#about" aria-label="Scroll to about section">
          <div className="flex h-[58px] w-[32px] items-start justify-center rounded-3xl border-2 border-white/25 p-2">
            <motion.div
              animate={{ y: [0, 22, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-2.5 w-2.5 rounded-full bg-gradient-to-b from-neon-pink to-neon-violet"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
