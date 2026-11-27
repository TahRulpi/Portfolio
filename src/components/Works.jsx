import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaItchIo, FaYoutube } from "react-icons/fa";

import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn } from "../utils/motion";
import SectionHeader from "./SectionHeader";

const categoryOf = (project) => {
  const tags = project.tags.map((t) => t.name.toLowerCase());
  if (tags.includes("unity")) return "Games";
  if (tags.includes("jupyter") || tags.includes("python")) return "AI & ML";
  return "Apps";
};

// "(solo project)" / "(group project)" at the end of a description becomes a badge
const splitDescription = (description) => {
  const match = description.match(/\s*\((solo|group) project\)\s*$/i);
  if (!match) return { text: description, team: null };
  return {
    text: description.slice(0, match.index).trim(),
    team: match[1].toLowerCase() === "solo" ? "Solo project" : "Group project",
  };
};

const LinkButton = ({ href, label, Icon, className = "" }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-[13px] font-medium text-white/85 transition-all duration-300 hover:border-white/25 hover:bg-white/10 hover:text-white ${className}`}
  >
    <Icon className="h-4 w-4" />
    {label}
  </a>
);

const ProjectCard = ({
  name,
  description,
  tags,
  image,
  source_code_link,
  itch_io_link,
  youtube_link,
  category,
}) => {
  const [expanded, setExpanded] = useState(false);
  const { text, team } = splitDescription(description);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="glass glass-hover gradient-border group flex flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3d1f4f]/40 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-snow backdrop-blur-md">
            {category}
          </span>
          {team && (
            <span className="rounded-full bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[#ffd1ee] backdrop-blur-md">
              {team}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[21px] font-semibold leading-snug text-white">
          {name.replace(/-/g, " ")}
        </h3>
        <p
          className={`mt-3 text-[14.5px] leading-relaxed text-secondary ${
            expanded ? "" : "line-clamp-3"
          }`}
        >
          {text}
        </p>
        {text.length > 150 && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="mt-1 self-start text-[13px] font-medium text-neon-pink hover:underline"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}

        <div className="mt-4 flex flex-wrap gap-3">
          {tags.map((tag) => (
            <span key={`${name}-${tag.name}`} className={`font-mono text-[12px] ${tag.color}`}>
              #{tag.name}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {itch_io_link && (
            <LinkButton
              href={itch_io_link}
              label="Play"
              Icon={FaItchIo}
              className="!border-neon-pink/40 !bg-neon-pink/15"
            />
          )}
          {youtube_link && <LinkButton href={youtube_link} label="Watch" Icon={FaYoutube} />}
          {source_code_link && <LinkButton href={source_code_link} label="Code" Icon={FaGithub} />}
        </div>
      </div>
    </motion.article>
  );
};

const Works = () => {
  const withCategory = useMemo(
    () => projects.map((p) => ({ ...p, category: categoryOf(p) })),
    []
  );
  const filters = ["All", ...new Set(withCategory.map((p) => p.category))];
  const [filter, setFilter] = useState("All");
  const visible =
    filter === "All" ? withCategory : withCategory.filter((p) => p.category === filter);

  return (
    <>
      <SectionHeader level="04" label="My work" title="Games &" accent="Projects" center>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mx-auto mt-4 max-w-3xl text-[16px] leading-[1.8] text-secondary"
        >
          Explore my projects that showcase skills in game development, problem-solving, and
          working with advanced technologies. These projects include descriptions and links
          to source codes and live demos.
        </motion.p>
      </SectionHeader>

      <div className="mt-10 flex justify-center">
        <div className="glass inline-flex flex-wrap justify-center gap-1 !rounded-full p-1.5">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`relative rounded-full px-3 py-2 text-[13px] sm:px-5 sm:text-[14px] font-medium transition-colors ${
                filter === f ? "text-white" : "text-white/60 hover:text-white"
              }`}
            >
              {filter === f && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-neon-pink to-neon-violet"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {f}
              <span className="ml-1.5 font-mono text-[11px] opacity-60">
                {f === "All"
                  ? withCategory.length
                  : withCategory.filter((p) => p.category === f).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <ProjectCard key={project.name} {...project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
