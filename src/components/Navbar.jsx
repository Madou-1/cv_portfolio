import React, { useState, useEffect } from 'react';
import { Download, Menu, X, Sparkles } from 'lucide-react';

export default function Navbar({ onOpenCv }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'À propos', href: '#about' },
    { name: 'Expérience', href: '#experience' },
    { name: 'Projets', href: '#projects' },
    { name: 'Compétences', href: '#skills' },
    { name: 'Formation', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-5xl rounded-full transition-all duration-500 ${
        scrolled
          ? 'bg-charcoal-900/85 backdrop-blur-xl border border-gold-500/25 shadow-2xl py-3 px-6 text-cream-100'
          : 'bg-transparent py-4 px-6 text-cream-100'
      }`}
    >
      <div className="flex items-center justify-between">
        {/* Brand Logo / Monogram */}
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <img
            src="/profile.jpg"
            alt="Mamadou Coulibaly"
            className="w-10 h-10 rounded-full object-cover border-2 border-gold-500/50 shadow-md group-hover:scale-105 transition-transform duration-300"
          />
          <div className="flex flex-col">
            <span className="font-bold tracking-tight text-sm text-cream-100 group-hover:text-gold-400 transition-colors">
              Mamadou Coulibaly
            </span>
            <span className="text-[10px] font-mono text-gold-400/80 tracking-widest uppercase">
              Dev PHP & IA
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-widest font-mono text-cream-100/70 hover:text-gold-400 transition-colors duration-200 relative group"
            >
              {link.name}
              <span className="absolute left-0 -bottom-1 w-0 h-[1.5px] bg-gold-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* CTA Download Button */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenCv}
            className="btn-magnetic flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-charcoal-950 font-bold text-xs tracking-wider uppercase shadow-lg hover:shadow-gold-500/20 active:scale-95 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Télécharger CV</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-cream-100 hover:text-gold-400 p-2 focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-gold-500/20 flex flex-col gap-4 bg-charcoal-900/95 backdrop-blur-2xl rounded-3xl p-6 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-mono uppercase tracking-wider text-cream-100/80 hover:text-gold-400 py-1"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenCv();
            }}
            className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gold-500 text-charcoal-950 font-bold text-xs uppercase tracking-wider mt-2"
          >
            <Download className="w-4 h-4" />
            <span>Télécharger CV</span>
          </button>
        </div>
      )}
    </nav>
  );
}
