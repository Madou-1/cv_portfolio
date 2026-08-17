import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2, Sparkles, Copy, ExternalLink } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import confetti from 'canvas-confetti';

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

gsap.registerPlugin(ScrollTrigger);

export default function Contact({ onOpenCv }) {
  const containerRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      // Configuration de la clé Web3Forms
      const web3FormsKey = 'be713955-c3bf-4616-b651-0126afa8ac0c';

      if (web3FormsKey && web3FormsKey !== 'YOUR_WEB3FORMS_ACCESS_KEY') {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: formData.name,
            email: formData.email,
            subject: formData.subject || `Nouveau message de ${formData.name} depuis votre Portfolio`,
            message: formData.message,
            from_name: formData.name,
            to_email: 'mrcoulibaly0102@gmail.com',
          }),
        });

        const result = await response.json();
        if (!result.success) {
          throw new Error(result.message || "Erreur lors de l'envoi du message.");
        }
      } else {
        // Envoi alternatif via Formspree / API direct ou mailto fallback
        const mailtoLink = `mailto:mrcoulibaly0102@gmail.com?subject=${encodeURIComponent(
          formData.subject || `Message Portfolio de ${formData.name}`
        )}&body=${encodeURIComponent(
          `Nom: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        )}`;
        
        // Simuler un léger délai réseau de 600ms pour valider la requête HTTP
        await new Promise((resolve) => setTimeout(resolve, 600));
        window.open(mailtoLink, '_blank');
      }

      // Trigger celebration confetti
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#D4A843', '#E5BC58', '#FFFFFF', '#1E1E26'],
      });

      setSenderName(formData.name);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    } catch (err) {
      console.error('Erreur envoi formulaire:', err);
      setErrorMsg(err.message || 'Une erreur est survenue lors de l’envoi. Veuillez réespayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-contact-item',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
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

  const contactDetails = [
    {
      icon: Mail,
      label: 'Adresse Email',
      value: 'mrcoulibaly0102@gmail.com',
      action: () => copyToClipboard('mrcoulibaly0102@gmail.com'),
      actionLabel: copiedEmail ? 'Copié !' : 'Copier',
    },
    {
      icon: Phone,
      label: 'Téléphone / WhatsApp',
      value: '+225 07 68 23 05 22',
      action: () => window.open('https://wa.me/2250768230522', '_blank'),
      actionLabel: 'Discuter sur WhatsApp',
    },
    {
      icon: MapPin,
      label: 'Localisation',
      value: 'Abidjan, Côte d’Ivoire',
      action: null,
    },
  ];

  return (
    <section id="contact" ref={containerRef} className="py-28 px-6 bg-charcoal-950 relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 mb-2 block">
            // Entrons en Contact
          </span>
          <h2 className="font-serif italic text-4xl sm:text-6xl text-cream-100 font-normal">
            Travaillons <span className="text-gold-gradient font-semibold not-italic">Ensemble</span>
          </h2>
          <p className="text-cream-100/60 font-mono text-sm mt-3">
            Vous avez un projet web, une automatisation IA à concevoir ou une opportunité ? Discutons-en dès maintenant.
          </p>
          <div className="w-16 h-[2px] bg-gold-500 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Direct Info & Socials */}
          <div className="lg:col-span-5 space-y-8 gsap-contact-item">

            <div className="glass-card p-8 rounded-[2.5rem] border border-gold-500/20 space-y-6">
              <h3 className="text-xl font-bold text-cream-100 mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold-400" />
                <span>Coordonnées Directes</span>
              </h3>

              {contactDetails.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div key={idx} className="flex items-start gap-4 group p-3 rounded-xl hover:bg-charcoal-900/60 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0 group-hover:scale-110 transition-transform">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-mono text-cream-100/50 uppercase tracking-wider">
                        {item.label}
                      </p>
                      <p className="text-sm font-semibold text-cream-100 truncate">
                        {item.value}
                      </p>
                      {item.action && (
                        <button
                          onClick={item.action}
                          className="mt-1 text-[11px] font-mono text-gold-400 hover:underline flex items-center gap-1 focus:outline-none"
                        >
                          <span>{item.actionLabel}</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social Networks Box */}
            <div className="glass-card p-6 rounded-[2rem] border border-gold-500/20 flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-gold-400 uppercase tracking-widest">Réseaux Sociaux</p>
                <p className="text-sm font-bold text-cream-100">Restons connectés</p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/Madou-1"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-charcoal-900 border border-gold-500/20 flex items-center justify-center text-cream-100 hover:text-gold-400 hover:border-gold-400 transition-all hover:scale-110"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mamadou-coulibaly-284788338"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-charcoal-900 border border-gold-500/20 flex items-center justify-center text-cream-100 hover:text-gold-400 hover:border-gold-400 transition-all hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Direct Download Button */}
            <button
              onClick={onOpenCv}
              className="w-full btn-magnetic py-4 px-6 rounded-2xl bg-charcoal-900 border border-gold-500/40 text-gold-400 font-bold text-xs uppercase tracking-wider hover:bg-gold-500 hover:text-charcoal-950 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Voir le CV complet au format PDF</span>
            </button>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 gsap-contact-item">
            <div className="glass-card p-8 md:p-10 rounded-[2.5rem] border border-gold-500/20 relative">

              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-gold-500/20 border border-gold-500 text-gold-400 mx-auto flex items-center justify-center animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-cream-100 font-serif italic">
                    Message Envoyé avec Succès !
                  </h3>
                  <p className="text-sm font-mono text-cream-100/70 max-w-md mx-auto">
                    Merci <span className="text-gold-400 font-semibold">{senderName || 'cher visiteur'}</span> pour votre message. Mamadou Coulibaly vous répondra dans les plus brefs délais.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-xl font-bold text-cream-100 mb-2 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-gold-400" />
                    <span>Envoyer un Message</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-cream-100/70 mb-2">
                        Votre Nom Complet *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ex: Jean Kouassi"
                        className="w-full px-4 py-3 rounded-xl bg-charcoal-900 border border-gold-500/20 text-cream-100 placeholder-cream-100/30 text-sm focus:outline-none focus:border-gold-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-cream-100/70 mb-2">
                        Votre Adresse Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Ex: jean.kouassi@exemple.com"
                        className="w-full px-4 py-3 rounded-xl bg-charcoal-900 border border-gold-500/20 text-cream-100 placeholder-cream-100/30 text-sm focus:outline-none focus:border-gold-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-cream-100/70 mb-2">
                      Sujet / Projet
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Ex: Développement d'une application Symfony"
                      className="w-full px-4 py-3 rounded-xl bg-charcoal-900 border border-gold-500/20 text-cream-100 placeholder-cream-100/30 text-sm focus:outline-none focus:border-gold-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-cream-100/70 mb-2">
                      Votre Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Décrivez votre projet ou votre demande..."
                      className="w-full px-4 py-3 rounded-xl bg-charcoal-900 border border-gold-500/20 text-cream-100 placeholder-cream-100/30 text-sm focus:outline-none focus:border-gold-400 transition-colors resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-mono">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-magnetic w-full py-4 rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 text-charcoal-950 font-extrabold text-sm uppercase tracking-wider shadow-xl hover:shadow-gold-500/25 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-charcoal-950 border-t-transparent animate-spin" />
                        <span>Envoi en cours...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Envoyer le Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
