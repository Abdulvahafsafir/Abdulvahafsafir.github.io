import About from "./components/About";
import Certification from "./components/Certification";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Hero from "./components/Hero";
import Internship from "./components/Internship";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import useReveal from "./hooks/useReveal";
import useTheme from "./hooks/useTheme";
import Footer from "./components/Footer";

// Inside your App component:

export default function App() {
  const [theme, toggleTheme] = useTheme();
  useReveal();

  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Education />
        <Internship />
        <Certification />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
return (
  <>
    {/* Your existing portfolio sections */}

    <Footer />
  </>
);
}
