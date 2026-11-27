import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import { FaGraduationCap } from "react-icons/fa";

import { SectionWrapper } from "../hoc";
import { fadeIn } from "../utils/motion";
import { testimonials } from "../constants";
import SectionHeader from "./SectionHeader";

const keywords = ["PPG signals", "Stress detection", "Wavelet transforms", "WESAD dataset"];

const Feedbacks = () => {
  return (
    <>
      <SectionHeader level="05" label="Take a look at my" title="Thesis" accent="Research" center />

      {testimonials.map((item, index) => (
        <motion.div
          key={`thesis-${index}`}
          variants={fadeIn("up", "spring", 0.2, 0.75)}
          className="glass gradient-border mx-auto mt-12 max-w-4xl overflow-hidden p-7 sm:p-10"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-neon-violet/30 blur-3xl" />
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-neon-pink to-neon-violet shadow-glow">
              <FaGraduationCap className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neon-cyan">
                Undergraduate thesis
              </p>
              <p className="font-display text-[19px] font-semibold text-white">
                Denoising PPG signals for stress detection
              </p>
            </div>
          </div>

          <p className="mt-6 text-[15.5px] leading-[1.85] text-secondary">{item.testimonial}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {keywords.map((k) => (
              <span key={k} className="chip !text-[12px]">
                {k}
              </span>
            ))}
          </div>

          <a
            href="https://drive.google.com/file/d/13faUCrq0bysiK6ch4kIyKnMkowRT1OkW/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group mt-8"
          >
            View full thesis paper
            <HiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      ))}
    </>
  );
};

export default SectionWrapper(Feedbacks, "thesis");
