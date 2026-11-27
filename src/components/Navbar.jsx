import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";

import { navLinks } from "../constants";
import { socials } from "../constants/socials";
import { logo } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Highlight the section that is currently on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const link = navLinks.find((n) => n.id === entry.target.dataset.spy);
            if (link) setActive(link.title);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach(({ id }) => {
      const section = document.getElementById(id)?.parentElement;
      if (section) {
        section.dataset.spy = id;
        observer.observe(section);
      }
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`flex w-full max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-6 ${
          scrolled
            ? "border-white/10 bg-[#fdeef8]/75 shadow-[0_10px_40px_-15px_rgba(200,100,180,0.45)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link
          to="/"
          className="group flex items-center gap-2.5"
          onClick={() => {
            setActive("");
            setToggle(false);
            window.scrollTo(0, 0);
          }}
        >
          <img
            src={logo}
            alt="Cherry Gaming logo"
            className="h-9 w-9 object-contain brightness-0 invert transition-transform duration-500 group-hover:rotate-12"
          />
          <p className="font-display text-[17px] font-bold tracking-tight text-white">
            Cherry<span className="text-gradient">Gaming</span>
          </p>
        </Link>

        <ul className="hidden list-none items-center gap-1 md:flex">
          {navLinks.map((nav) => (
            <li key={nav.id}>
              <a
                href={`#${nav.id}`}
                onClick={() => setActive(nav.title)}
                className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors duration-300 ${
                  active === nav.title ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {active === nav.title && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {nav.title}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1 md:flex">
          {socials.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="grid h-9 w-9 place-items-center rounded-full text-white/60 transition-all duration-300 hover:bg-white/10 hover:text-neon-pink"
            >
              <Icon className="h-[17px] w-[17px]" />
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label={toggle ? "Close menu" : "Open menu"}
          aria-expanded={toggle}
          onClick={() => setToggle(!toggle)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
        >
          {toggle ? <HiX className="h-5 w-5" /> : <HiMenuAlt3 className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {toggle && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="glass absolute inset-x-3 top-[76px] p-6 md:hidden"
            style={{ background: "rgba(253, 236, 248, 0.96)" }}
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((nav, i) => (
                <motion.li
                  key={nav.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={`#${nav.id}`}
                    onClick={() => {
                      setToggle(false);
                      setActive(nav.title);
                    }}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 font-display text-[18px] font-semibold ${
                      active === nav.title ? "bg-white/10 text-white" : "text-white/70"
                    }`}
                  >
                    {nav.title}
                    <span className="font-mono text-[11px] text-neon-pink/80">
                      0{i + 1}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-5 flex gap-2 border-t border-white/10 pt-5">
              {socials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white/80"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
