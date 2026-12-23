import React, { useEffect, useRef } from 'react';
import { CheckCircle2, ExternalLink, MessageSquare, Layers, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const containerRef = useRef(null);

  const projects = [
    {
      name: 'Izicop',
      type: 'SaaS · En ligne',
      icon: Layers,
      description:
        'Logiciel de caisse et de gestion pour bars, maquis, restaurants et lounges en Afrique de l’Ouest, conçu et développé sous la marque Madou Tech.',
      features: [
        'Prise de commande sur tablette avec plan de salle par zones.',
        'Écran cuisine (KDS) et bons de commande pour la cuisine et le bar.',
        'Caisse multi-moyens : Wave, Orange Money et espèces en FCFA.',
        'Gestion du bar et des stocks bouteilles avec alertes de rupture.',
        'Codes PIN par serveur, clôture de caisse et rapports en un clic.',
      ],
      tags: ['Next.js 14', 'Supabase', 'Tailwind CSS', 'Vercel'],
      link: { href: 'https://izicop.net', label: 'Voir izicop.net', icon: ExternalLink },
      note: 'Lancement avec une offre « établissements pionniers ».',
    },
    {
      name: 'Assistant WhatsApp pour PME',
      type: 'Automatisation IA · Madou Tech',
      icon: MessageSquare,
      description:
        'Assistant IA connecté à WhatsApp qui répond aux clients d’une PME, prend les rendez-vous et relance automatiquement, pour ne plus perdre de demandes.',
      features: [
        'Réponses automatiques aux questions des clients sur WhatsApp.',
        'Prise de rendez-vous directement dans la conversation.',
        'Relances automatiques des clients.',
      ],
      tags: ['N8N', 'IA générative', 'WhatsApp', 'Webhooks'],
      link: null,
      note: 'Démo vidéo disponible sur demande.',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-project-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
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
    <section
      id="projects"
      ref={containerRef}
      className="py-28 px-6 bg-charcoal-950 border-y border-gold-500/10 relative"
    >
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-gold-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 mb-2 block">
            // Réalisations Concrètes
          </span>
          <h2 className="font-serif italic text-4xl sm:text-5xl text-cream-100 font-normal">
            Mes <span className="text-gold-gradient font-semibold not-italic">Projets</span>
          </h2>
          <div className="w-16 h-[2px] bg-gold-500 mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => {
            const IconComp = project.icon;
            const LinkIcon = project.link?.icon;

            return (
              <div
                key={project.name}
                className="gsap-project-card glass-card glass-card-hover p-8 rounded-[2.5rem] border border-gold-500/20 flex flex-col group"
              >
                {/* Header */}
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono text-cream-100/50 uppercase tracking-wider text-right">
                    {project.type}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-cream-100 group-hover:text-gold-400 transition-colors mb-3">
                  {project.name}
                </h3>

                <p className="text-sm text-cream-100/80 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {project.features.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs text-cream-100/70">
                      <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-gold-500/10 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-charcoal-900 text-cream-100/60 border border-gold-500/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer: link or note */}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[11px] font-mono text-cream-100/50 flex items-center gap-1.5">
                    {!project.link && <Sparkles className="w-3.5 h-3.5 text-gold-400" />}
                    {project.note}
                  </p>
                  {project.link && (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-magnetic inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-gold-500/40 text-cream-100 font-bold text-xs uppercase tracking-wider hover:border-gold-400 hover:text-gold-400"
                    >
                      <LinkIcon className="w-3.5 h-3.5" />
                      <span>{project.link.label}</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
