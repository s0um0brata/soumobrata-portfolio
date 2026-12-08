import { useEffect } from "react";
import { useSelector } from "react-redux";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import TechNetworkBackground from "./components/TechNetworkBackground/TechNetworkBackground";
import { Analytics } from "@vercel/analytics/react";

import "./App.css";

function App() {
  const theme = useSelector((state) => state.theme.mode);

  useEffect(() => {
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  return (
    <div className={`app theme-${theme}`}>
      <TechNetworkBackground />

      <div className="app-content">
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
          <Footer />
        </main>
      </div>
       <Analytics />
    </div>
  );
}

export default App;
