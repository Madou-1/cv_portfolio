import React from 'react';
import { Heart, ArrowUp, Code2 } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal-950 text-cream-100/70 border-t border-gold-500/20 rounded-t-[3rem] md:rounded-t-[4rem] relative overflow-hidden pt-16 pb-12 px-6">

      {/* Subtle Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">

        {/* Left Side: Photo & Copyright */}
        <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
          <img
            src="/profile.jpg"
            alt="Mamadou Coulibaly"
            className="w-10 h-10 rounded-full object-cover border-2 border-gold-500/40 shadow-md"
          />
          <div>
            <p className="text-sm font-bold text-cream-100">
              Mamadou Coulibaly
            </p>
            <p className="text-xs font-mono text-cream-100/50 mt-0.5">
              Développeur PHP / Symfony & Automatisation IA
            </p>
          </div>
        </div>

        {/* Center: Live Status & Vibe Coding */}
        <div className="flex flex-col items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-charcoal-900 border border-gold-500/20 text-xs font-mono text-gold-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>En ligne & disponible pour projets</span>
          </div>
          <p className="text-[11px] font-mono text-cream-100/40 flex items-center gap-1.5">
            <span>Tout Droit Réservé Mamadou Coulibaly</span>
            <Code2 className="w-3 h-3 text-gold-400" />
            <span>© 2026</span>
          </p>
        </div>

        {/* Right Side: Back to Top Button */}
        <button
          onClick={scrollToTop}
          className="btn-magnetic w-12 h-12 rounded-full bg-charcoal-900 border border-gold-500/30 flex items-center justify-center text-cream-100 hover:text-gold-400 hover:border-gold-400 transition-all shadow-lg focus:outline-none"
          aria-label="Retour en haut"
        >
          <ArrowUp className="w-5 h-5" />
        </button>

      </div>
    </footer>
  );
}
