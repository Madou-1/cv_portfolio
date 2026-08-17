import React, { useEffect, useRef } from 'react';
import { GraduationCap, Award, BookOpen, Cpu, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const containerRef = useRef(null);

  const educationList = [
    {
      year: 'DÉCEMBRE 2024',
      degree: 'Certificat de Réussite — Arduino Uno',
      institution: 'Plateforme Officielle / Certification IoT',
      description:
        'Maîtrise des microcontrôleurs Arduino, programmation en C/C++, gestion d’entrées/sorties numériques & analogiques et câblage de capteurs.',
      badge: 'Certificat Réussi avec Succès',
      icon: Cpu,
    },
    {
      year: '2020 - 2024',
      degree: 'Certifications Développement Web',
      institution: 'Mimo.org & SoloLearn',
      description:
        'Validation de compétences clés sur plusieurs parcours de développement web: HTML5/CSS3, JavaScript (ES6+), PHP, SQL et algorithmique.',
      badge: 'Certificats de Spécialisation',
      icon: Award,
    },
    {
      year: '2017 - 2018',
      degree: 'Brevet de Technicien (BT) en Électronique',
      institution: 'Enseignement Technique & Professionnel',
      description:
        'Bases solides en électronique analogique et numérique, schémas de câblage, logique combinatoire et composants semi-conducteurs.',
      badge: 'Diplôme d’État',
      icon: GraduationCap,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-edu-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={containerRef} className="py-28 px-6 bg-charcoal-900 relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 mb-2 block">
            // Qualifications & Parchemin
          </span>
          <h2 className="font-serif italic text-4xl sm:text-5xl text-cream-100 font-normal">
            Diplômes & <span className="text-gold-gradient font-semibold not-italic">Certifications</span>
          </h2>
          <div className="w-16 h-[2px] bg-gold-500 mx-auto mt-4" />
        </div>

        {/* Stacked Vertical Education Cards */}
        <div className="space-y-6">
          {educationList.map((edu, idx) => {
            const IconComp = edu.icon;

            return (
              <div
                key={idx}
                className="gsap-edu-card glass-card glass-card-hover p-8 rounded-[2.5rem] border border-gold-500/20 flex flex-col md:flex-row md:items-center justify-between gap-6 group"
              >
                <div className="flex items-start gap-6">
                  {/* Icon Badge */}
                  <div className="w-14 h-14 rounded-2xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0 group-hover:scale-110 transition-transform">
                    <IconComp className="w-7 h-7" />
                  </div>

                  <div>
                    {/* Year Tag & Institution */}
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="font-mono text-xs font-bold text-gold-400 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20">
                        {edu.year}
                      </span>
                      <span className="font-mono text-xs text-cream-100/50 uppercase tracking-wider">
                        {edu.institution}
                      </span>
                    </div>

                    {/* Degree Title */}
                    <h3 className="text-xl font-bold text-cream-100 group-hover:text-gold-400 transition-colors mb-2">
                      {edu.degree}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-cream-100/70 font-sans leading-relaxed max-w-2xl">
                      {edu.description}
                    </p>
                  </div>
                </div>

                {/* Badge Status */}
                <div className="shrink-0 self-start md:self-center">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal-950 text-gold-400 text-xs font-mono border border-gold-500/30 shadow-md">
                    <CheckCircle className="w-3.5 h-3.5 text-gold-400" />
                    {edu.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
