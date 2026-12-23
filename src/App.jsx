import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CvModal from './components/CvModal';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const handleOpenCv = () => {
    setCvModalOpen(true);
  };

  const handleCloseCv = () => {
    setCvModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-charcoal-900 text-cream-100 font-sans selection:bg-gold-500 selection:text-charcoal-950">
      {/* Navbar Floating Pill */}
      <Navbar onOpenCv={handleOpenCv} />

      {/* Main Sections */}
      <main>
        <Hero onOpenCv={handleOpenCv} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact onOpenCv={handleOpenCv} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive CV Modal & PDF Generator */}
      <CvModal isOpen={cvModalOpen} onClose={handleCloseCv} />
    </div>
  );
}
