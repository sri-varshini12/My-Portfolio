import React from 'react';
import Header from './Header';
import Hero from './Hero';
import About from './About';
import Education from './Education';
import Certificates from './Certificates';
import Platforms from './Platforms';
import Skills from './Skills';
import Achievements from './Achievements';
import Projects from './Projects';
import Contact from './Contact';
import Footer from './Footer';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5e1da] via-white to-[#f5e1da]">
      <Header />
      <Hero />
      <About />
      <Education />
      <Certificates />
      <Platforms />
      <Skills />
      <Achievements />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default Portfolio;