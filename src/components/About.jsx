import React, { useEffect, useRef } from 'react';
import { Award, Zap, Code, ShieldCheck, Cpu, Terminal } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-about-item',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const highlights = [
    {
      icon: Terminal,
      title: 'Profil Autodidacte & Rigoureux',
      desc: 'Formé en autonomie complète (Mimo, SoloLearn, documentation officielle), avec une discipline de fer.',
    },
    {
      icon: Code,
      title: 'Écosystème PHP / Symfony',
      desc: 'Conception d’architectures backend solides, gestion des ORM, APIs REST et POO avancée.',
    },
    {
      icon: Zap,
      title: 'Automatisation & IA',
      desc: 'Intégration d’agents IA intelligents (Claude Code), pipelines N8N et automatisation de processus métiers.',
    },
    {
      icon: Cpu,
      title: 'Fondations Électroniques',
      desc: 'Diplômé BT Électronique (2017-2018) & Certifié Arduino Uno (2024), alliance unique entre Hardware et Software.',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 px-6 bg-charcoal-950 border-y border-gold-500/10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Dramatic Title */}
          <div className="lg:col-span-5 flex flex-col justify-between gsap-about-item">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-400 mb-3 block">
                // Manifeste Personnel
              </span>
              <h2 className="font-serif italic text-4xl sm:text-5xl lg:text-6xl text-cream-100 font-normal leading-tight mb-6">
                À propos de <span className="text-gold-gradient font-semibold not-italic block">Mamadou</span>
              </h2>
              <p className="text-cream-100/70 font-mono text-sm leading-relaxed mb-8">
                "Combiner la rigueur logique des composants électroniques avec la puissance infinie du code et de l'intelligence artificielle."
              </p>
            </div>

            {/* Quick Tech Badge Pill Cloud */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-gold-500/15">
              {['PHP 8', 'Symfony', 'Automatisation IA', 'Claude Code', 'N8N', 'Docker', 'MySQL', 'Arduino'].map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-mono px-3 py-1.5 rounded-full bg-charcoal-900 border border-gold-500/20 text-gold-400/90"
                >
                  #{tech}
                </span>
              ))}
            </div>
          </div>

          {/* Vertical Fine Divider (Desktop) */}
          <div className="hidden lg:block lg:col-span-1 self-stretch relative">
            <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-gradient-to-b from-transparent via-gold-500/40 to-transparent" />
          </div>

          {/* Right Column: Narrative Presentation */}
          <div className="lg:col-span-6 space-y-6 text-cream-100/90 text-lg leading-relaxed font-sans gsap-about-item">
            <p className="first-letter:text-5xl first-letter:font-serif first-letter:italic first-letter:text-gold-400 first-letter:mr-3 first-letter:float-left">
              Développeur passionné par le web et l'automatisation par intelligence artificielle, je conçois des applications hautement performantes, élégantes et sur mesure. Mon objectif principal est de transformer des besoins fonctionnels complexes en expériences utilisateur fludiques, robustes et intelligentes.
            </p>
            <p className="text-cream-200/80">
              Fort d'un parcours autodidacte exemplaire enrichi par des certifications reconnues (Mimo.org, SoloLearn) et un diplôme technique en Électronique (BT), je possède une double compétence rare. Je comprends la couche matérielle comme les abstractions applicatives les plus élevées.
            </p>
            <p className="text-cream-200/80">
              Aujourd'hui, j'exploite la puissance de <strong className="text-gold-400 font-semibold">PHP & Symfony</strong> pour bâtir des backends scalables, associés à des outils d'automatisation d'avant-garde comme <strong className="text-gold-400 font-semibold">N8N</strong>, des conteneurs <strong className="text-gold-400 font-semibold">Docker</strong>, des bases <strong className="text-gold-400 font-semibold">MySQL</strong> et des agents assistés par <strong className="text-gold-400 font-semibold">Claude Code</strong>.
            </p>

            {/* Cards Grid inside About */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-charcoal-900/80 border border-gold-500/15 hover:border-gold-500/40 transition-all duration-300 group"
                  >
                    <div className="w-9 h-9 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 mb-3 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-sm text-cream-100 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-cream-100/60 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
