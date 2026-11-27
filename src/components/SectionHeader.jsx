import { motion } from "framer-motion";

import { styles } from "../styles";
import { textVariant } from "../utils/motion";

const SectionHeader = ({ level, label, title, accent, center = false, children }) => (
  <motion.div variants={textVariant()} className={center ? "text-center" : ""}>
    <p className={`${styles.sectionSubText} ${center ? "justify-center" : ""}`}>
      {level && <span className="text-white/40">LVL {level} ·</span>}
      {label}
    </p>
    <h2 className={`${styles.sectionHeadText} mt-3`}>
      {title}
      {accent && !accent.startsWith(".") && " "}
      {accent && <span className="text-gradient">{accent}</span>}
    </h2>
    {children}
  </motion.div>
);

export default SectionHeader;
