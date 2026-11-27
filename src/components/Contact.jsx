import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { HiPaperAirplane } from "react-icons/hi2";

import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import { socials } from "../constants/socials";
import SectionHeader from "./SectionHeader";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // "success" | "error" | null

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    emailjs
      .send(
        "service_6d4m9te",
        "template_fmohisu",
        {
          from_name: form.name,
          to_name: "Rulpi",
          from_email: form.email,
          to_email: "tahrulpi97@gmail.com",
          message: form.message,
        },
        "4yMPpXoopN-SgdPqC"
      )
      .then(
        () => {
          setLoading(false);
          setStatus("success");
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          setLoading(false);
          setStatus("error");
          console.error(error);
        }
      );
  };

  return (
    <div className="flex flex-col-reverse gap-10 overflow-hidden xl:mt-6 xl:flex-row">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="glass gradient-border flex-[0.8] p-7 sm:p-10"
      >
        <SectionHeader level="06" label="Get in touch" title="Contact" accent="." />
        <p className="mt-4 text-[15.5px] text-secondary">
          Have a game idea, a role, or just want to say hi? Drop a message.
        </p>

        <form ref={formRef} onSubmit={handleSubmit} className="mt-10 flex flex-col gap-6">
          <label className="flex flex-col gap-2.5">
            <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-white/60">
              Your name
            </span>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="What's your good name?"
              className="input-field"
            />
          </label>
          <label className="flex flex-col gap-2.5">
            <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-white/60">
              Your email
            </span>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email address?"
              className="input-field"
            />
          </label>
          <label className="flex flex-col gap-2.5">
            <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-white/60">
              Your message
            </span>
            <textarea
              rows={6}
              name="message"
              required
              value={form.message}
              onChange={handleChange}
              placeholder="What do you want to say?"
              className="input-field resize-none"
            />
          </label>

          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={loading} className="btn-primary group disabled:opacity-70">
              {loading ? "Sending..." : "Send message"}
              <HiPaperAirplane className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            {status === "success" && (
              <p role="status" className="text-[14px] text-emerald-300">
                Thank you. I will get back to you as soon as possible.
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="text-[14px] text-rose-300">
                Ahh, something went wrong. Please try again.
              </p>
            )}
          </div>
        </form>

        <div className="mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-8">
          {socials.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="chip transition-colors hover:border-neon-pink/50 hover:text-white"
            >
              <Icon className="h-4 w-4" />
              {name}
            </a>
          ))}
        </div>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="h-[350px] md:h-[550px] xl:h-auto xl:flex-1"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
