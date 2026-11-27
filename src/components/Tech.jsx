import { motion } from "framer-motion";

import { technologies } from "../constants";
import { SectionWrapper } from "../hoc";
import SectionHeader from "./SectionHeader";

const Tech = () => {
  return (
    <>
      <SectionHeader level="03" label="Inventory" title="Tech" accent="Stack." center>
        <p className="mx-auto mt-4 max-w-xl text-[16px] text-secondary">
          The tools I equip for building games, AI models and everything in between.
        </p>
      </SectionHeader>

      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-3 gap-3 xs:grid-cols-4 sm:gap-4 md:grid-cols-6">
        {technologies.map((technology, index) => (
          <motion.div
            key={technology.name}
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.04, duration: 0.45, ease: "easeOut" }}
            whileHover={{ y: -6, rotate: -2 }}
            className="glass glass-hover gradient-border group flex aspect-square flex-col items-center justify-center gap-3 !rounded-2xl p-3"
          >
            <span className="absolute left-2.5 top-2 font-mono text-[9px] text-white/30">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="grid h-14 w-14 place-items-center rounded-full bg-white/90 p-2.5 shadow-[0_0_30px_-6px_rgba(255,79,216,0.6)] transition-transform duration-500 group-hover:scale-110 sm:h-16 sm:w-16">
              <img
                src={technology.icon}
                alt={technology.name}
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </div>
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.12em] text-white/70 group-hover:text-white sm:text-[12px]">
              {technology.name}
            </p>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
