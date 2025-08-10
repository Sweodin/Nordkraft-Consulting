import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Viking-inspired decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-brand-gold/30 rotate-45"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-viking-fire/30 rotate-12"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-brand-gold/20 -rotate-45"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="space-y-8">
          {/* Main heading */}
          <div>
            <h1 className="font-display text-brand-gold text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-tight">
              NORDKRAFT
            </h1>
            <div className="mt-2">
              <p className="font-display text-brand-text-light text-2xl sm:text-3xl md:text-4xl font-light">
                CONSULTING
              </p>
              <div className="w-32 h-px bg-brand-gold mx-auto mt-4"></div>
            </div>
          </div>

          {/* Subtitle */}
          <div className="max-w-3xl mx-auto">
            <p className="font-sans text-brand-text-light/90 text-lg sm:text-xl md:text-2xl leading-relaxed">
              Styrka genom strategi. Jag leder företag mot framgång med 
              <span className="text-brand-gold"> nordisk precision</span> och 
              <span className="text-brand-gold"> orubblig beslutsamhet</span>.
            </p>
          </div>

          {/* Viking-inspired tagline */}
          <div className="space-y-4">
            <p className="font-sans text-brand-text-light/70 uppercase tracking-widest text-sm sm:text-base">
              • Strategisk Rådgivning • Företagsutveckling • Ledarskap •
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12">
            <a
              href="#contact"
              className="group relative px-8 py-4 bg-transparent border-2 border-brand-gold text-brand-gold font-sans uppercase tracking-wider text-sm font-medium transition-all duration-300 hover:bg-brand-gold hover:text-brand-bg"
            >
              <span className="relative z-10">Starta Din Resa</span>
              <div className="absolute inset-0 bg-brand-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </a>
            
            <a
              href="#services"
              className="px-8 py-4 bg-transparent border border-brand-text-light/30 text-brand-text-light font-sans uppercase tracking-wider text-sm font-medium transition-all duration-300 hover:border-brand-gold hover:text-brand-gold"
            >
              Våra Tjänster
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator - moved outside main content */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <svg className="w-6 h-6 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
