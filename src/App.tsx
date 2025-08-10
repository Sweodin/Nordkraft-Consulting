import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';

const App: React.FC = () => {
  return (
    <div className="relative text-brand-text-light">
      {/* Nordic gradient background */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      
      {/* Viking-inspired overlay pattern */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-viking-blue/30 via-transparent to-viking-fire/20"></div>
        {/* Subtle geometric pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(197, 165, 120, 0.1) 0%, transparent 50%), 
                           radial-gradient(circle at 75% 75%, rgba(52, 73, 94, 0.1) 0%, transparent 50%)`,
          backgroundSize: '100px 100px'
        }}></div>
      </div>
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
