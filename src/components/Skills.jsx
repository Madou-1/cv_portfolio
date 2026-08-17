import React, { useState, useEffect, useRef } from 'react';
import { Code, Bot, Server, Database, Cpu, Check, Layers, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const sectionRef = useRef(null);

  const skillsData = [
    {
      id: 'php-symfony',
      name: 'PHP 8 / Symfony',
      category: 'backend',
      percentage: 92,
      icon: Code,
      subtitle: 'Architecture Backend & Framework MVC',
      description: 'Maîtrise complète des concepts orientés objet, ORM Doctrine, Twig, APIs RESTful et sécurité Symfony.',
      details: ['Symfony 6/7', 'POO Avancée', 'Doctrine ORM', 'APIs REST', 'Composer'],
    },
    {
      id: 'ai-automation',
      name: 'Automatisation IA & Claude Code',
      category: 'ai',
      percentage: 95,
      icon: Bot,
      subtitle: 'Agents Autonomes & Workflows N8N',
      description: 'Création de pipelines d’automatisation complexes connectant LLMs, webhooks et APIs d’entreprise.',
      details: ['Claude Code', 'N8N Pipelines', 'Prompt Engineering', 'Webhooks', 'IA Generative'],
    },
    {
      id: 'docker',
      name: 'Docker & DevOps Basics',
      category: 'infra',
      percentage: 85,
      icon: Server,
      subtitle: 'Conteneurisation d’Environnements',
      description: 'Isolation d’environnements de dev et prod, écriture de Dockerfile et orchestration Docker Compose.',
      details: ['Docker Compose', 'Containers PHP/MySQL', 'Volumes & Networks', 'CLI Linux'],
    },
    {
      id: 'mysql',
      name: 'MySQL & Base de Données',
      category: 'backend',
      percentage: 88,
      icon: Database,
      subtitle: 'Modélisation & Optimisation SQL',
      description: 'Conception de schémas relationnels normalisés, écriture de requêtes complexes et indexation.',
      details: ['Schémas Relationnels', 'Requêtes SQL', 'Indexation & Performance', 'Migrations'],
    },
    {
      id: 'arduino',
      name: 'IoT & Arduino (Systèmes Embarqués)',
      category: 'iot',
      percentage: 82,
      icon: Cpu,
      subtitle: 'Certifié Arduino Uno (Déc. 2024)',
      description: 'Programmation de microcontrôleurs C/C++, lecture de capteurs et intégration avec serveurs web.',
      details: ['BT Électronique', 'C/C++ Arduino Uno', 'Prototypage Capteurs', 'Interfaces Hardware/Web'],
    },
  ];

  const categories = [
    { id: 'all', label: 'Toutes les compétences' },
    { id: 'backend', label: 'Backend & SQL' },
    { id: 'ai', label: 'IA & Automatisation' },
    { id: 'infra', label: 'Docker & Infra' },
    { id: 'iot', label: 'IoT & Électronique' },
  ];

  const filteredSkills =
    activeCategory === 'all'
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-skill-card',
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-28 px-6 bg-charcoal-950 border-y border-gold-500/10 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 mb-2 block">
            // Tableau de Bord Technique
          </span>
          <h2 className="font-serif italic text-4xl sm:text-5xl text-cream-100 font-normal">
            Compétences & <span className="text-gold-gradient font-semibold not-italic">Maîtrise</span>
          </h2>
          <p className="text-cream-100/60 font-mono text-sm mt-3">
            Un écosystème axé sur la performance backend, la conteneurisation et l’automatisation intelligente.
          </p>
          <div className="w-16 h-[2px] bg-gold-500 mx-auto mt-4" />
        </div>

        {/* Category Filters Pill Row */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gold-500 text-charcoal-950 font-bold shadow-lg shadow-gold-500/20 scale-105'
                  : 'bg-charcoal-900 text-cream-100/70 hover:text-cream-100 hover:bg-charcoal-800 border border-gold-500/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSkills.map((skill) => {
            const IconComp = skill.icon;
            const radius = 36;
            const circumference = 2 * Math.PI * radius;
            const strokeDashoffset = circumference - (skill.percentage / 100) * circumference;

            return (
              <div
                key={skill.id}
                className="gsap-skill-card glass-card glass-card-hover p-8 rounded-[2.5rem] border border-gold-500/20 flex flex-col justify-between group"
              >
                <div>
                  {/* Skill Card Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-500/20 to-gold-600/5 border border-gold-500/30 flex items-center justify-center text-gold-400 group-hover:scale-110 transition-transform">
                      <IconComp className="w-6 h-6" />
                    </div>

                    {/* Circular Percentage Meter SVG */}
                    <div className="relative w-20 h-20 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="40"
                          cy="40"
                          r={radius}
                          stroke="#1E1E26"
                          strokeWidth="6"
                          fill="transparent"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r={radius}
                          stroke="url(#goldGradient)"
                          strokeWidth="6"
                          strokeDasharray={circumference}
                          strokeDashoffset={strokeDashoffset}
                          strokeLinecap="round"
                          fill="transparent"
                          className="transition-all duration-1000 ease-out"
                        />
                        <defs>
                          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FFF0C3" />
                            <stop offset="100%" stopColor="#D4A843" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <span className="absolute font-mono text-sm font-bold text-cream-100">
                        {skill.percentage}%
                      </span>
                    </div>
                  </div>

                  {/* Titles */}
                  <h3 className="text-xl font-bold text-cream-100 group-hover:text-gold-400 transition-colors mb-1">
                    {skill.name}
                  </h3>
                  <p className="text-xs font-mono text-gold-400/80 mb-3">
                    {skill.subtitle}
                  </p>
                  <p className="text-xs text-cream-100/70 leading-relaxed mb-6 font-sans">
                    {skill.description}
                  </p>
                </div>

                {/* Sub-skills list */}
                <div className="pt-4 border-t border-gold-500/10">
                  <div className="flex flex-wrap gap-1.5">
                    {skill.details.map((item, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-charcoal-900 text-[10px] font-mono text-cream-100/80 border border-gold-500/15"
                      >
                        <Check className="w-3 h-3 text-gold-400" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Global Mastery Banner */}
        <div className="mt-16 p-8 rounded-[2.5rem] bg-gradient-to-r from-charcoal-900 via-charcoal-850 to-charcoal-900 border border-gold-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 shrink-0">
              <Sparkles className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-bold text-lg text-cream-100">
                Toujours en quête d'excellence & d'innovation
              </h4>
              <p className="text-xs font-mono text-cream-100/60 mt-1">
                Veille permanente sur Symfony 7, les agents IA autonomes et les microservices conteneurisés.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="btn-magnetic px-6 py-3 rounded-full bg-gold-500 text-charcoal-950 font-bold text-xs uppercase tracking-wider whitespace-nowrap shadow-lg"
          >
            Discuter d'un projet
          </a>
        </div>

      </div>
    </section>
  );
}
