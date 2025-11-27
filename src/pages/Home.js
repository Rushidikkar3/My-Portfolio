import React from "react";
import Hero from "../components/Hero/Hero.jsx";
import About from "../components/About/About.jsx";
import Skills from "../components/Skills/Skills.jsx";

import Contact from "../components/Contact/Contact.jsx";
// import Projects from "../components/Projects/Projects.jsx ";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      {/* <Projects/> */}
      <Contact />
    </>
  );
}

export default Home;
