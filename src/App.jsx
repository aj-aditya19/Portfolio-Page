import React, { useState, useCallback } from "react";
import Splash from "./components/Splash";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import { useReveal } from "./hooks/useReveal";
import "./styles/base.css";
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/about.css";
import "./styles/skills.css";
import "./styles/projects.css";
import "./styles/projectModal.css";
import "./styles/allProjects.css";
import "./styles/timeline.css";
import "./styles/contact.css";
import "./styles/footer.css";
import "./styles/splash.css";

export default function App() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);
  useReveal();

  return (
    <>
      {loading && <Splash onDone={done} />}
      <Header />
      <main className="w" id="top">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
