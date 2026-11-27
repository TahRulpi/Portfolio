import { BrowserRouter } from "react-router-dom";

import { About, Contact, Experience, Feedbacks, Hero, Navbar, Tech, Works, StarsCanvas } from "./components";

const App = () => {
  return (
    <BrowserRouter>
      <div className='relative z-0 bg-primary'>
        {/* Hero Section */}
        <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
          <Navbar />
          <Hero />
        </div>

        {/* Pink and Purple Gradient Section */}
        <section className="pink-purple-gradient">
          <About />
        </section>

        <section className="pink-purple-gradient">
          <Experience />
        </section>

        <section className="pink-purple-gradient">
          <Tech />
        </section>

        <section className="pink-purple-gradient">
          <Works />
        </section>

        <section className="pink-purple-gradient">
          <Feedbacks />
        </section>

        <div className='relative z-0'>
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
