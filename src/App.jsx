import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 transition-colors duration-300 selection:bg-primary-500/30">
      <Navbar />
      <main className="space-y-0">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <div className="pb-20">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
