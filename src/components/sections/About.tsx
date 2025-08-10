import React, { useEffect, useState } from 'react';

const About: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="about" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-brand-gold text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                Vårt Arv
              </h2>
              <div className="w-20 h-1 bg-brand-gold mb-8"></div>
            </div>

            <div className="space-y-6 text-brand-text-light/90 text-lg leading-relaxed">
              <p>
                Som <span className="text-brand-gold font-semibold">vikingarna</span> en gång navigerade okända hav 
                med mod och precision, guidar jag moderna företag genom affärsvärldens utmaningar med samma 
                <span className="text-brand-gold"> orubbliga beslutsamhet</span>.
              </p>
              
              <p>
                Jag är <span className="text-brand-gold font-semibold">Peter Gustafsson</span>, grundare av Nordkraft Consulting. 
                Min filosofi bygger på principen att verklig framgång kräver både 
                <span className="text-brand-gold"> strategisk visdom</span> och 
                <span className="text-brand-gold"> handlingskraft</span>. Jag kombinerar nordisk 
                pragmatism med modern affärsstrategi.
              </p>

              <p>
                Med över 15 års erfarenhet har jag lett företag genom transformationer, 
                expansioner och kriser. Jag tror på att bygga långsiktiga partnerskap med mina kunder, 
                inte bara leverera kortsiktiga lösningar.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-brand-gold/20">
              <div className="text-center">
                <div className="font-display text-brand-gold text-3xl font-bold">50+</div>
                <div className="font-sans text-brand-text-light/70 text-sm uppercase tracking-wider">Kunder</div>
              </div>
              <div className="text-center">
                <div className="font-display text-brand-gold text-3xl font-bold">15+</div>
                <div className="font-sans text-brand-text-light/70 text-sm uppercase tracking-wider">År Erfarenhet</div>
              </div>
              <div className="text-center">
                <div className="font-display text-brand-gold text-3xl font-bold">95%</div>
                <div className="font-sans text-brand-text-light/70 text-sm uppercase tracking-wider">Framgång</div>
              </div>
            </div>
          </div>

          {/* Right content - Viking-inspired visual */}
          <div className="relative">
            <div className="relative z-10 bg-gradient-to-br from-viking-blue/20 to-transparent p-8 border border-brand-gold/30">
              <div className="space-y-6">
                <h3 className="font-display text-brand-gold text-2xl font-bold">Våra Värderingar</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="text-brand-gold text-xl mt-1 flex-shrink-0">⚔️</div>
                    <div>
                      <h4 className="font-sans text-brand-text-light font-semibold mb-2">Mod (Courage)</h4>
                      <p className="text-brand-text-light/80 text-sm">Jag tar de svåra besluten och navigerar okända territorier.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="text-brand-gold text-xl mt-1 flex-shrink-0">🛡️</div>
                    <div>
                      <h4 className="font-sans text-brand-text-light font-semibold mb-2">Ära (Honor)</h4>
                      <p className="text-brand-text-light/80 text-sm">Integritet och ärlighet i alla mina affärsrelationer.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="text-brand-gold text-xl mt-1 flex-shrink-0">⚡</div>
                    <div>
                      <h4 className="font-sans text-brand-text-light font-semibold mb-2">Styrka (Strength)</h4>
                      <p className="text-brand-text-light/80 text-sm">Uthållighet och resiliens i långa transformationer.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="text-brand-gold text-xl mt-1 flex-shrink-0">🧭</div>
                    <div>
                      <h4 className="font-sans text-brand-text-light font-semibold mb-2">Visdom (Wisdom)</h4>
                      <p className="text-brand-text-light/80 text-sm">Djup förståelse för affärer och mänsklig natur.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle corner accents */}
            <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-brand-gold/30"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-brand-gold/30"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
