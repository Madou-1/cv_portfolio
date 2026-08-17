import React, { useEffect, useRef } from 'react';
import { Briefcase, Calendar, CheckCircle2, Terminal, Code2, Cpu } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const containerRef = useRef(null);

  const experiences = [
    {
      period: '2023 - PRÉSENT',
      role: 'Développeur PHP / Symfony & Consultant Automatisation IA',
      company: 'Projets Indépendants & Solutions Métiers',
      type: 'Indépendant / Freelance',
      icon: Terminal,
      description:
        'Conception et réalisation d’applications web haut de gamme avec Symfony 6/7 et PHP 8. Intégration de pipelines d’automatisation IA (Claude Code, N8N) pour optimiser les processus métiers.',
      achievements: [
        'Développement d’architectures backend modulaires et sécurisées sous Symfony.',
        'Mise en place de workflows automatisés d’extraction de données et génération de rapports via N8N.',
        'Conteneurisation complète d’environnements de développement et de production avec Docker.',
        'Modélisation et optimisation de bases de données relationnelles sous MySQL.',
      ],
      tags: ['PHP 8', 'Symfony', 'N8N', 'Claude Code', 'Docker', 'MySQL'],
    },
    {
      period: '2024 (DÉCEMBRE)',
      role: 'Spécialiste Prototypage IoT & Intégration Hardware',
      company: 'Projets Personnels & Système Embarqué',
      type: 'Prototypage & Recherche',
      icon: Cpu,
      description:
        'Conception de systèmes électroniques intelligents basés sur la plateforme Arduino Uno, reliant le monde physique aux services web.',
      achievements: [
        'Obtention du Certificat Arduino Uno avec félicitations.',
        'Développement de micro-programmes C/C++ pour la lecture de capteurs et contrôle d’actionneurs.',
        'Création d’APIs Web légères (PHP/MySQL) pour collecter et visualiser les données IoT en temps réel.',
      ],
      tags: ['Arduino Uno', 'C/C++', 'Capteurs IoT', 'APIs REST', 'Électronique'],
    },
    {
      period: '2020 - 2024',
      role: 'Développeur Web Autodidacte — Apprentissage Continu',
      company: 'Formations Certifiantes (Mimo.org, SoloLearn)',
      type: 'Auto-formation Certifiée',
      icon: Code2,
      description:
        'Parcours intensif d’apprentissage autonome des algorithmes, de la programmation orientée objet (POO) et du développement web moderne.',
      achievements: [
        'Obtention de multiples certificats en développement web (JavaScript, HTML5/CSS3, SQL, PHP).',
        'Réalisation de nombreux projets d’entraînement pratiques pour valider chaque concept théorique.',
        'Acquisition d’une grande autonomie dans la résolution de problèmes complexes et la veille technologique.',
      ],
      tags: ['HTML/CSS', 'JavaScript', 'SQL', 'Mimo', 'SoloLearn', 'Autodidacte'],
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gsap-exp-card').forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: index % 2 === 0 ? -50 : 50,
            y: 20,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={containerRef} className="py-28 px-6 bg-charcoal-900 relative">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-gold-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 mb-2 block">
            // Parcours Professionnel
          </span>
          <h2 className="font-serif italic text-4xl sm:text-5xl text-cream-100 font-normal">
            Expériences & <span className="text-gold-gradient font-semibold not-italic">Réalisations</span>
          </h2>
          <div className="w-16 h-[2px] bg-gold-500 mx-auto mt-4" />
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Central Vertical Line (Desktop) / Left Line (Mobile) */}
          <div className="absolute top-0 bottom-0 left-6 md:left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-gold-500/10 via-gold-500/40 to-gold-500/10" />

          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              const IconComp = exp.icon;

              return (
                <div
                  key={idx}
                  className={`gsap-exp-card relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-charcoal-950 border-2 border-gold-500 flex items-center justify-center text-gold-400 shadow-xl z-20">
                    <IconComp className="w-4 h-4" />
                  </div>

                  {/* Card Content Box */}
                  <div className="pl-16 md:pl-0 md:w-1/2 md:px-8 w-full">
                    <div className="glass-card glass-card-hover p-8 rounded-[2.5rem] relative group border border-gold-500/20">
                      
                      {/* Period Badge & Type */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 text-gold-400 font-mono text-xs font-bold border border-gold-500/30">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>
                        <span className="text-[11px] font-mono text-cream-100/50 uppercase tracking-wider">
                          {exp.type}
                        </span>
                      </div>

                      {/* Job Title & Company */}
                      <h3 className="text-xl font-bold text-cream-100 group-hover:text-gold-400 transition-colors mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-mono text-gold-400/80 mb-4">
                        {exp.company}
                      </p>

                      {/* Description */}
                      <p className="text-sm text-cream-100/80 leading-relaxed mb-6">
                        {exp.description}
                      </p>

                      {/* Achievements List */}
                      <ul className="space-y-2 mb-6">
                        {exp.achievements.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs text-cream-100/70">
                            <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-gold-500/10">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-charcoal-900 text-cream-100/60 border border-gold-500/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                  {/* Empty Spacer Column on Desktop */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
