# Rulpi's 3D Portfolio

Personal portfolio of **Tahlamuna Rulpi**, a Unity game developer working in AI and machine learning. It's a single-page site with interactive 3D scenes, built with React and Three.js.

## Features

- 3D hero scene (desktop PC model) and a rotating Earth in the contact section, rendered with react-three-fiber
- Floating 3D tech-stack balls
- Animated experience timeline and project cards (Framer Motion, react-tilt)
- Working contact form powered by EmailJS
- Responsive layout styled with Tailwind CSS

## Tech stack

React 18 · Vite 6 · Three.js · @react-three/fiber · @react-three/drei · Framer Motion · Tailwind CSS 3 · EmailJS

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # run ESLint
```

## Editing content

Almost all of the site's text lives in `src/constants/index.js`: services, the tech list, work experience, projects and testimonials. Images and icons are imported in `src/assets/index.js`; to add a tech icon, drop the image in `src/assets/tech/`, export it from `src/assets/index.js`, and add an entry to `technologies`.

## Project structure

```
public/            3D models (desktop_pc, planet) and the site logo
src/
  assets/          images, tech icons and company logos
  components/      page sections (Hero, About, Experience, Tech, Works, Contact, ...)
    canvas/        Three.js scenes (Computers, Earth, Ball, Stars)
  constants/       all site content
  hoc/             section wrapper with scroll animation
  utils/motion.js  Framer Motion variants
```

## Links

- GitHub: [TahRulpi](https://github.com/TahRulpi)
- LinkedIn: [Tahlamuna Rulpi](https://www.linkedin.com/in/tahlamuna-rulpi-1ab164227/)
- Games: [rulpi10.itch.io](https://rulpi10.itch.io/)
- YouTube: [@cherrygamingTRx](https://www.youtube.com/@cherrygamingTRx)

## Credits

3D models from Sketchfab, licensed under [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/):

- ["Smol Ame in an Upcycled Terrarium [HololiveEn]"](https://sketchfab.com/3d-models/smol-ame-in-an-upcycled-terrarium-hololiveen-490cecc249d242188fda5ad3160a4b24) by [Seafoam](https://sketchfab.com/seafoam) (`public/desktop_pc`)
- ["Stylized planet"](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70) by [cmzw](https://sketchfab.com/cmzw) (`public/planet`)

Tech icons for Python and C# are from [Devicon](https://devicon.dev) (MIT).
