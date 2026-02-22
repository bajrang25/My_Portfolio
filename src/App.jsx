import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AnimatedBackground from "./components/AnimatedBackground";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import Work from "./pages/Work";

function App() {
  return (
    <>
      <AnimatedBackground />
      <Navbar />

      <Home />
      <About />
      <Work />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}

export default App;