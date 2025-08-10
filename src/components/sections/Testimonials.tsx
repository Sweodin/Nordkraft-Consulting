import React, { useEffect, useState } from 'react';

const Testimonials: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const testimonials = [
    {
      quote: "Nordkraft hjälpte oss att navigera genom vår mest utmanande period. Deras strategiska insikter och orubbliga stöd var avgörande för vår framgång.",
      author: "Anna Lindberg",
      position: "VD, TechNova AB",
      company: "TechNova AB"
    },
    {
      quote: "Som vikingarna erövrade nya världar, hjälpte Nordkraft oss att erövra nya marknader. Deras expertis inom internationell expansion är enastående.",
      author: "Erik Johansson",
      position: "Grundare",
      company: "Nordic Solutions"
    },
    {
      quote: "Nordkrafts ledarskapsprogram transformerade vårt team. Vi gick från kaos till en väloljad maskin som arbetar mot gemensamma mål.",
      author: "Maria Andersson",
      position: "HR-Chef",
      company: "Malmö Industries"
    }
  ];

  return (
    <section id="testimonials" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Floating decorative elements with parallax */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute top-16 left-20 w-32 h-32 border border-viking-fire/20 rotate-45 transition-transform duration-75"
          style={{ transform: `translateY(${(scrollY - 2200) * 0.12}px) rotate(45deg)` }}
        ></div>
        <div 
          className="absolute bottom-20 right-16 w-28 h-28 border border-brand-gold/20 -rotate-12 transition-transform duration-75"
          style={{ transform: `translateY(${(scrollY - 2200) * -0.08}px) rotate(-12deg)` }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div 
          className="text-center mb-16 transition-transform duration-75"
          style={{ transform: `translateY(${(scrollY - 2200) * 0.04}px)` }}
        >
          <h2 className="font-display text-brand-gold text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Våra Allierade
          </h2>
          <div className="w-20 h-1 bg-brand-gold mx-auto mb-8"></div>
          <p className="font-sans text-brand-text-light/80 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            Som vikingarna byggde starka allianser, bygger jag långsiktiga partnerskap med mina kunder. 
            Här är vad några av mina allierade säger om vår resa tillsammans.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-viking-blue/10 to-transparent p-8 border border-brand-gold/20 transition-transform duration-75"
              style={{ transform: `translateY(${(scrollY - 2400) * (0.07 + (index * 0.01))}px)` }}
            >
              {/* Quote Icon */}
              <div className="text-brand-gold text-4xl font-display mb-6">"</div>

              {/* Quote */}
              <blockquote className="text-brand-text-light/90 leading-relaxed mb-8 italic">
                {testimonial.quote}
              </blockquote>

              {/* Author */}
              <div className="border-t border-brand-gold/20 pt-6">
                <div className="font-sans text-brand-gold font-semibold">
                  {testimonial.author}
                </div>
                <div className="font-sans text-brand-text-light/70 text-sm">
                  {testimonial.position}
                </div>
                <div className="font-sans text-brand-text-light/50 text-xs uppercase tracking-wider mt-1">
                  {testimonial.company}
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-4 h-4 border border-brand-gold/30 rotate-45 group-hover:border-brand-gold/60 transition-colors duration-300"></div>
              <div className="absolute bottom-4 left-4 w-3 h-3 bg-brand-gold/20 group-hover:bg-brand-gold/40 transition-colors duration-300"></div>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div 
          className="text-center mt-16 transition-transform duration-75"
          style={{ transform: `translateY(${(scrollY - 2600) * 0.06}px)` }}
        >
          <h3 className="font-display text-brand-gold text-2xl font-bold mb-4">
            Betrodd av Ledande Företag
          </h3>
          <p className="text-brand-text-light/70 text-sm uppercase tracking-wider">
            Från Startup till Börsnoterat
          </p>
        </div>

        {/* Company logos placeholder */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
          <div className="text-center">
            <div className="h-12 bg-brand-gold/20 flex items-center justify-center border border-brand-gold/30">
              <span className="font-display text-brand-gold text-sm">TECHCORP</span>
            </div>
          </div>
          <div className="text-center">
            <div className="h-12 bg-brand-gold/20 flex items-center justify-center border border-brand-gold/30">
              <span className="font-display text-brand-gold text-sm">NORDIC AB</span>
            </div>
          </div>
          <div className="text-center">
            <div className="h-12 bg-brand-gold/20 flex items-center justify-center border border-brand-gold/30">
              <span className="font-display text-brand-gold text-sm">MALMÖ IND</span>
            </div>
          </div>
          <div className="text-center">
            <div className="h-12 bg-brand-gold/20 flex items-center justify-center border border-brand-gold/30">
              <span className="font-display text-brand-gold text-sm">SOLUTIONS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
