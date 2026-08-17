import React, { useEffect, useRef } from 'react';
import { Download, Mail, ArrowDown, Cpu, Code2, Bot, Sparkles, Terminal } from 'lucide-react';
import gsap from 'gsap';

export default function Hero({ onOpenCv }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-hero-item',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.2,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-center items-center pt-28 pb-28 md:pb-32 px-6 overflow-hidden bg-charcoal-900"
    >
      {/* Ambient Radial Lighting Overlay */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-gold-400/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e1e2615_1px,transparent_1px),linear-gradient(to_bottom,#1e1e2615_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">

        {/* Profile Avatar / Monogram Ring */}
        <div className="gsap-hero-item relative mb-8 group">
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 opacity-75 blur-md group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-slow" />
          <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full p-1 bg-charcoal-950 border border-gold-500/40 flex items-center justify-center overflow-hidden shadow-2xl">
            <img
              src="/profile.jpg"
              alt="Mamadou Coulibaly"
              className="w-full h-full rounded-full object-cover border border-gold-500/30 group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="absolute -bottom-2 right-2 bg-gold-500 text-charcoal-950 p-2 rounded-full shadow-lg border-2 border-charcoal-900">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        {/* Status Pill */}
        <div className="gsap-hero-item inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-charcoal-800/80 border border-gold-500/30 text-gold-400 text-xs font-mono mb-6 backdrop-blur-md shadow-inner">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Disponible pour projets & opportunités</span>
        </div>

        {/* Massive Name */}
        <h1 className="gsap-hero-item text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-cream-100 uppercase mb-4 leading-none">
          Mamadou <span className="text-gold-gradient font-black">Coulibaly</span>
        </h1>

        {/* Pro Title in Serif Italique */}
        <p className="gsap-hero-item font-serif italic text-xl sm:text-2xl md:text-3xl lg:text-4xl text-cream-200 max-w-3xl mb-8 leading-relaxed">
          Développeur PHP / Symfony & Automatisation IA
        </p>

        {/* Monospace Quick Stats Row */}
        <div className="gsap-hero-item flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-mono text-cream-100/70 mb-10 py-3 px-6 rounded-2xl bg-charcoal-850/60 border border-gold-500/10 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-gold-400" />
            <span>[3+] ans d'autodidacte & Tech</span>
          </div>
          <span className="text-gold-500/40 hidden sm:inline">•</span>
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-gold-400" />
            <span>[Symfony, Docker, N8N, Claude Code]</span>
          </div>
          <span className="text-gold-500/40 hidden sm:inline">•</span>
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-gold-400" />
            <span>Abidjan, Côte d'Ivoire</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="gsap-hero-item flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-12 md:mb-16">
          <button
            onClick={onOpenCv}
            className="btn-magnetic flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 text-charcoal-950 font-extrabold text-sm uppercase tracking-wider shadow-xl hover:shadow-gold-500/30"
          >
            <Download className="w-4 h-4" />
            <span>Télécharger le CV</span>
          </button>

          <a
            href="#contact"
            className="btn-magnetic flex items-center gap-3 px-8 py-4 rounded-full bg-transparent border-2 border-gold-500/40 text-cream-100 font-bold text-sm uppercase tracking-wider hover:border-gold-400 hover:text-gold-400 backdrop-blur-md"
          >
            <Mail className="w-4 h-4" />
            <span>Me Contacter</span>
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream-100/50 hover:text-gold-400 transition-colors animate-float"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest">Explorer</span>
        <ArrowDown className="w-4 h-4" />
      </a>
    </section>
  );
}
