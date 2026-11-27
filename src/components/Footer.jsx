import { navLinks } from "../constants";
import { socials } from "../constants/socials";
import { logo } from "../assets";

const Footer = () => (
  <footer className="relative border-t border-white/10 bg-[#05031280]">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-12 md:flex-row md:items-start md:justify-between">
      <div className="max-w-sm">
        <div className="flex items-center gap-2.5">
          <img src={logo} alt="" className="h-8 w-8 object-contain brightness-0 invert" />
          <p className="font-display text-[17px] font-bold text-white">
            Cherry<span className="text-gradient">Gaming</span>
          </p>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-secondary">
          Tahlamuna Rulpi, Unity game developer and AI/ML enthusiast.
        </p>
      </div>

      <nav className="flex flex-wrap gap-x-8 gap-y-3">
        {navLinks.map((nav) => (
          <a
            key={nav.id}
            href={`#${nav.id}`}
            className="text-[14px] text-white/60 transition-colors hover:text-white"
          >
            {nav.title}
          </a>
        ))}
      </nav>

      <div className="flex gap-2">
        {socials.map(({ name, href, Icon }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all hover:border-neon-pink/50 hover:text-neon-pink"
          >
            <Icon className="h-4 w-4" />
          </a>
        ))}
      </div>
    </div>
    <div className="border-t border-white/5 px-5 py-5 text-center font-mono text-[11px] tracking-wide text-white/35">
      © {new Date().getFullYear()} Rulpi · 3D models from Sketchfab (
      <a className="underline hover:text-white/70" href="http://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
      ):{" "}
      <a className="underline hover:text-white/70" href="https://sketchfab.com/3d-models/smol-ame-in-an-upcycled-terrarium-hololiveen-490cecc249d242188fda5ad3160a4b24" target="_blank" rel="noopener noreferrer">desktop by Seafoam</a>
      ,{" "}
      <a className="underline hover:text-white/70" href="https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70" target="_blank" rel="noopener noreferrer">planet by cmzw</a>
    </div>
  </footer>
);

export default Footer;
