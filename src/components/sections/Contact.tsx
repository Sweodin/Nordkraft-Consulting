import React, { useState, useEffect } from 'react';

const Contact: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Floating decorative elements with parallax */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute top-20 right-10 w-36 h-36 border border-brand-gold/20 rotate-30 transition-transform duration-75"
          style={{ transform: `translateY(${(scrollY - 3000) * 0.1}px) rotate(30deg)` }}
        ></div>
        <div 
          className="absolute bottom-32 left-20 w-20 h-20 border border-viking-fire/20 -rotate-45 transition-transform duration-75"
          style={{ transform: `translateY(${(scrollY - 3000) * -0.12}px) rotate(-45deg)` }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-brand-gold text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Starta Din Expedition
          </h2>
          <div className="w-20 h-1 bg-brand-gold mx-auto mb-8"></div>
          <p className="font-sans text-brand-text-light/80 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            Varje stor expedition börjar med ett första steg. Kontakta mig idag och låt mig planera 
            din väg till framgång tillsammans.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left content with parallax */}
          <div 
            className="transition-transform duration-75"
            style={{ transform: `translateY(${(scrollY - 3000) * 0.05}px)` }}
          >
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-viking-blue/10 to-transparent border border-brand-gold/20 p-8">
                <h3 className="font-display text-brand-gold text-2xl font-bold mb-6">
                  Kontaktinformation
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 border border-brand-gold/50 flex items-center justify-center mt-1">
                      <div className="w-2 h-2 bg-brand-gold"></div>
                    </div>
                    <div>
                      <h4 className="font-sans text-brand-text-light font-semibold mb-1">Adress</h4>
                      <p className="text-brand-text-light/80 text-sm">
                        Storgatan 123<br />
                        111 22 Stockholm<br />
                        Sverige
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 border border-brand-gold/50 flex items-center justify-center mt-1">
                      <div className="w-2 h-2 bg-brand-gold"></div>
                    </div>
                    <div>
                      <h4 className="font-sans text-brand-text-light font-semibold mb-1">Telefon</h4>
                      <p className="text-brand-text-light/80 text-sm">+46 8 123 456 78</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 border border-brand-gold/50 flex items-center justify-center mt-1">
                      <div className="w-2 h-2 bg-brand-gold"></div>
                    </div>
                    <div>
                      <h4 className="font-sans text-brand-text-light font-semibold mb-1">E-post</h4>
                      <p className="text-brand-text-light/80 text-sm">kontakt@nordkraft.se</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 border border-brand-gold/50 flex items-center justify-center mt-1">
                      <div className="w-2 h-2 bg-brand-gold"></div>
                    </div>
                    <div>
                      <h4 className="font-sans text-brand-text-light font-semibold mb-1">Öppettider</h4>
                      <p className="text-brand-text-light/80 text-sm">
                        Måndag - Fredag: 08:00 - 18:00<br />
                        Helger: Efter överenskommelse
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Contact Options */}
              <div className="space-y-4">
                <h3 className="font-display text-brand-gold text-xl font-bold">
                  Snabb Kontakt
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href="tel:+46812345678"
                    className="flex items-center justify-center space-x-2 py-3 border border-brand-gold/30 text-brand-text-light hover:border-brand-gold hover:text-brand-gold transition-colors duration-300"
                  >
                    <span className="text-sm">📞</span>
                    <span className="font-sans text-sm uppercase tracking-wider">Ring Nu</span>
                  </a>
                  
                  <a
                    href="mailto:kontakt@nordkraft.se"
                    className="flex items-center justify-center space-x-2 py-3 border border-brand-gold/30 text-brand-text-light hover:border-brand-gold hover:text-brand-gold transition-colors duration-300"
                  >
                    <span className="text-sm">✉️</span>
                    <span className="font-sans text-sm uppercase tracking-wider">E-post</span>
                  </a>
                </div>
              </div>

              {/* Response Time */}
              <div className="bg-gradient-to-r from-brand-gold/10 to-transparent p-6 border-l-2 border-brand-gold">
                <h4 className="font-sans text-brand-gold font-semibold mb-2">Snabb Respons</h4>
                <p className="text-brand-text-light/80 text-sm">
                  Vi svarar på alla förfrågningar inom 24 timmar. För akuta ärenden, ring direkt.
                </p>
              </div>
            </div>
          </div>

          {/* Right form with parallax */}
          <div 
            className="transition-transform duration-75"
            style={{ transform: `translateY(${(scrollY - 3000) * 0.08}px)` }}
          >
            <div className="bg-gradient-to-br from-viking-blue/10 to-transparent p-8 border border-brand-gold/30">
              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block font-sans text-brand-text-light text-sm font-medium mb-2 uppercase tracking-wider">
                      Namn *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-transparent border border-brand-gold/30 text-brand-text-light placeholder-brand-text-light/50 focus:border-brand-gold focus:outline-none transition-colors duration-300"
                      placeholder="Ditt namn"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-sans text-brand-text-light text-sm font-medium mb-2 uppercase tracking-wider">
                      E-post *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-transparent border border-brand-gold/30 text-brand-text-light placeholder-brand-text-light/50 focus:border-brand-gold focus:outline-none transition-colors duration-300"
                      placeholder="din@email.se"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block font-sans text-brand-text-light text-sm font-medium mb-2 uppercase tracking-wider">
                    Företag
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-brand-gold/30 text-brand-text-light placeholder-brand-text-light/50 focus:border-brand-gold focus:outline-none transition-colors duration-300"
                    placeholder="Ditt företag"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block font-sans text-brand-text-light text-sm font-medium mb-2 uppercase tracking-wider">
                    Meddelande *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-brand-gold/30 text-brand-text-light placeholder-brand-text-light/50 focus:border-brand-gold focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="Berätta om dina utmaningar och mål..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-transparent border-2 border-brand-gold text-brand-gold font-sans uppercase tracking-wider text-sm font-medium transition-all duration-300 hover:bg-brand-gold hover:text-brand-bg"
                >
                  Skicka Meddelande
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
