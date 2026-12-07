import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Home from "../components/Home";
import About from "../components/About";
import Education from "../components/Education";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Contact from "../components/Contact";

export const metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <div className="min-h-screen">
        <Navbar />

        <main id="main-content" tabIndex={-1} className="w-full outline-none">
          <Home />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Education />
          <Contact />
        </main>

        <Footer />
    </div>
  );
}
