import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Footer,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components";

const App = () => {
  return (
    <BrowserRouter>
      <div className="noise relative z-0 min-h-screen overflow-x-hidden bg-primary">
        {/* Ambient glows that run down the page */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="blob left-[-10%] top-[110vh] h-[480px] w-[480px] bg-neon-violet" />
          <div className="blob right-[-12%] top-[180vh] h-[520px] w-[520px] bg-neon-pink opacity-30" />
          <div className="blob left-[-8%] top-[300vh] h-[420px] w-[420px] bg-neon-cyan opacity-[0.12]" />
          <div className="blob right-[-10%] top-[420vh] h-[520px] w-[520px] bg-neon-violet opacity-30" />
        </div>

        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Tech />
        <Works />
        <Feedbacks />

        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
