import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Training from './components/Training';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <div className="celestial-bg"></div>
      <div className="blob-bg"></div>
      <div className="blob-bg blob-2"></div>
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Training />
      </main>
      
      <Footer />
    </>
  );
}

export default App;
