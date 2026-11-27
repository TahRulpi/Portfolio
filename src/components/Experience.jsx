import { motion } from "framer-motion";

import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import SectionHeader from "./SectionHeader";

const ExperienceCard = ({ experience, index, latest }) => {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative grid grid-cols-[40px_1fr] gap-5 md:grid-cols-[1fr_56px_1fr] md:gap-8">
      {/* Date (desktop, opposite side) */}
      <div
        className={`hidden md:flex items-start pt-6 ${
          isLeft ? "md:order-3 justify-start" : "md:order-1 justify-end"
        }`}
      >
        <span className="font-mono text-[13px] uppercase tracking-[0.18em] text-secondary">
          {experience.date}
        </span>
      </div>

      {/* Node */}
      <div className="relative flex justify-center md:order-2">
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="relative z-10 mt-4 grid h-10 w-10 place-items-center overflow-hidden rounded-full border-2 border-white/20 shadow-glow md:h-14 md:w-14"
          style={{ background: experience.iconBg }}
        >
          <img
            src={experience.icon}
            alt={experience.company_name}
            className="h-[62%] w-[62%] object-contain"
          />
        </motion.div>
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`glass glass-hover p-6 sm:p-7 ${isLeft ? "md:order-1" : "md:order-3"}`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-neon-cyan md:hidden">
            {experience.date}
          </span>
          {latest && (
            <span className="rounded-full bg-gradient-to-r from-neon-pink to-neon-violet px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-white">
              Latest
            </span>
          )}
        </div>
        <h3 className="mt-2 font-display text-[22px] font-semibold text-white">
          {experience.title}
        </h3>
        <p className="mt-1 text-[15px] font-medium text-gradient">{experience.company_name}</p>

        <ul className="mt-5 space-y-2.5">
          {experience.points.map((point, i) => (
            <li
              key={`experience-point-${i}`}
              className="flex gap-3 text-[14.5px] leading-relaxed text-secondary"
            >
              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-neon-pink" />
              <span>{point.trim()}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
};

const Experience = () => {
  // Show the most recent role first
  const ordered = [...experiences].reverse();

  return (
    <>
      <SectionHeader
        level="02"
        label="What I have done so far"
        title="Work"
        accent="Experience."
        center
      />

      <div className="relative mt-16">
        <div
          aria-hidden
          className="absolute bottom-0 left-[20px] top-0 w-px bg-gradient-to-b from-neon-pink via-neon-violet to-transparent md:left-1/2 md:-translate-x-1/2"
        />
        <div className="flex flex-col gap-10">
          {ordered.map((experience, index) => (
            <ExperienceCard
              key={`${experience.company_name}-${experience.title}`}
              experience={experience}
              index={index}
              latest={index === 0}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "experience");
