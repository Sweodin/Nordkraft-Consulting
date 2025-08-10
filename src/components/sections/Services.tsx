import React from 'react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Strategisk Rådgivning",
      subtitle: "Vägen till Valhalla",
      description: "Jag utvecklar långsiktiga strategier som leder ditt företag mot bestående framgång. Som vikingarna planerade sina expeditioner, planerar jag din affärsresa.",
      features: [
        "Affärsstrategi & planering",
        "Marknadsanalys & konkurrentinsikt",
        "Tillväxtstrategier",
        "Riskhantering"
      ],
      icon: "⚔️"
    },
    {
      title: "Företagsutveckling",
      subtitle: "Bygga Starka Skepp",
      description: "Jag stärker din organisations fundament och processer. Varje vikingaskepp var byggt för att tåla de hårdaste stormarna - så bygger jag ditt företag.",
      features: [
        "Organisationsutveckling",
        "Processoptimering",
        "Digital transformation",
        "Kvalitetssäkring"
      ],
      icon: "🛡️"
    },
    {
      title: "Ledarskapsträning",
      subtitle: "Smida Jarlar",
      description: "Jag utvecklar ledare som inspirerar och guidar sina team genom alla utmaningar. Som vikingahövdingar ledde genom exempel, lär jag dig att leda med auktoritet.",
      features: [
        "Ledarskapsutveckling",
        "Teambuilding",
        "Konflikthantering",
        "Kommunikationsträning"
      ],
      icon: "👑"
    },
    {
      title: "Krishantering",
      subtitle: "Navigera Stormar",
      description: "När stormarna kommer hjälper jag dig att navigera säkert till lugna vatten. Jag har lett företag genom kriser och vet vad som krävs för överlevnad.",
      features: [
        "Krishantering & kommunikation",
        "Omstrukturering",
        "Kostnadskontroll",
        "Återhämtningsstrategier"
      ],
      icon: "⚡"
    }
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-gradient-to-b from-transparent to-viking-blue/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-brand-gold text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Våra Tjänster
          </h2>
          <div className="w-20 h-1 bg-brand-gold mx-auto mb-8"></div>
          <p className="font-sans text-brand-text-light/80 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            Som vikingarna behärskade olika färdigheter för att erövra nya världar, 
            behärskar jag olika discipliner för att leda ditt företag till framgång.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative bg-gradient-to-br from-viking-blue/10 to-transparent border border-brand-gold/20 p-8 transition-all duration-300 hover:border-brand-gold/50 hover:shadow-lg hover:shadow-brand-gold/10"
            >
              {/* Service Icon */}
              <div className="text-4xl mb-6">{service.icon}</div>

              {/* Service Header */}
              <div className="mb-6">
                <h3 className="font-display text-brand-gold text-2xl font-bold mb-2">
                  {service.title}
                </h3>
                <p className="font-sans text-brand-text-light/70 text-sm uppercase tracking-wider">
                  {service.subtitle}
                </p>
                <div className="w-12 h-px bg-brand-gold mt-4"></div>
              </div>

              {/* Service Description */}
              <p className="text-brand-text-light/90 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Service Features */}
              <ul className="space-y-3">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <div className="w-1.5 h-1.5 bg-brand-gold flex-shrink-0"></div>
                    <span className="text-brand-text-light/80 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Decorative corner */}
              <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-brand-gold/30 group-hover:border-brand-gold/60 transition-colors duration-300"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-brand-gold/30 group-hover:border-brand-gold/60 transition-colors duration-300"></div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 pt-16 border-t border-brand-gold/20">
          <h3 className="font-display text-brand-gold text-3xl font-bold mb-6">
            Redo att Börja Din Expedition?
          </h3>
          <p className="text-brand-text-light/80 mb-8 max-w-2xl mx-auto">
            Låt mig hjälpa dig att navigera mot framgång. Kontakta mig idag för en kostnadsfri konsultation.
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-transparent border-2 border-brand-gold text-brand-gold font-sans uppercase tracking-wider text-sm font-medium transition-all duration-300 hover:bg-brand-gold hover:text-brand-bg"
          >
            Boka Konsultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
