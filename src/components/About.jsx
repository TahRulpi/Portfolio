import { motion } from "framer-motion";

import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn } from "../utils/motion";
import SectionHeader from "./SectionHeader";

const accents = [
  "from-neon-pink/30 to-transparent",
  "from-neon-violet/30 to-transparent",
  "from-neon-cyan/25 to-transparent",
  "from-fuchsia-500/30 to-transparent",
];

const ServiceCard = ({ index, title, icon }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.15, 0.75)}
    whileHover={{ y: -8 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className="glass glass-hover gradient-border group overflow-hidden p-7"
  >
    <div
      className={`absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${accents[index % accents.length]} blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-60`}
    />
    <span className="font-mono text-[11px] tracking-[0.2em] text-white/40">
      0{index + 1}
    </span>
    <div className="mt-6 grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-white/5">
      <img src={icon} alt="" className="h-10 w-10 object-contain" />
    </div>
    <h3 className="mt-6 font-display text-[20px] font-semibold text-white">{title}</h3>
  </motion.div>
);

const About = () => {
  return (
    <>
      <SectionHeader level="01" label="My intro" title="Overview" accent="." />

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-6 max-w-3xl text-[17px] leading-[1.8] text-secondary"
      >
        I’m a Software and Game Developer passionate about building innovative software
        solutions and engaging gaming experiences. I enjoy turning ideas into functional,
        user-friendly applications and immersive games through programming, creative
        problem-solving, and technology. With experience in C#, C++, Python, Unity, and
        foundational Unreal Engine development, I’m interested in software engineering, game
        mechanics, interactive 3D environments, and AI-driven solutions. I’m always eager to
        learn new technologies, explore creative ideas, and take on challenges that help me
        grow as a developer. Let’s collaborate and build something impactful!
      </motion.p>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
