import React, { useRef } from 'react';
import { X, Printer, Download, Sparkles, CheckCircle2, Mail, Phone, MapPin, Award, Terminal } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export default function CvModal({ isOpen, onClose }) {
  const printRef = useRef(null);

  if (!isOpen) return null;

  const handleDownloadPdf = async () => {
    const element = printRef.current;
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#0F0F13',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('CV_Mamadou_Coulibaly.pdf');
    } catch (err) {
      console.error('PDF generation error, fallback to window.print', err);
      window.print();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-charcoal-950/85 backdrop-blur-xl overflow-y-auto">

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-charcoal-900 border border-gold-500/30 rounded-[2.5rem] shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">

        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-gold-500/20 bg-charcoal-950/80 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 font-mono text-xs font-bold">
              CV
            </div>
            <div>
              <h3 className="text-sm font-bold text-cream-100">
                Curriculum Vitae — Mamadou Coulibaly
              </h3>
              <p className="text-[11px] font-mono text-gold-400">
                Format Officiel & Téléchargeable
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadPdf}
              className="btn-magnetic hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500 text-charcoal-950 font-bold text-xs uppercase tracking-wider shadow-md hover:bg-gold-400"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger PDF</span>
            </button>
            <button
              onClick={() => window.print()}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal-800 border border-gold-500/30 text-cream-100 font-mono text-xs hover:border-gold-400"
            >
              <Printer className="w-4 h-4 text-gold-400" />
              <span>Imprimer</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-cream-100/70 hover:text-gold-400 hover:bg-charcoal-800 transition-colors"
              aria-label="Fermer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Document Body */}
        <div className="overflow-y-auto p-6 md:p-10 space-y-8 text-cream-100" ref={printRef}>

          {/* Document Header */}
          <div className="p-8 rounded-3xl bg-gradient-to-r from-charcoal-950 via-charcoal-900 to-charcoal-950 border border-gold-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <img
                src="/profile.jpg"
                alt="Mamadou Coulibaly"
                className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-gold-500/50 shadow-xl shrink-0"
              />
              <div>
                <span className="text-xs font-mono text-gold-400 uppercase tracking-widest block mb-1">
                  // Développeur Web & Spécialiste IA
                </span>
                <h1 className="text-2xl md:text-3xl font-extrabold uppercase text-cream-100 tracking-tight">
                  Mamadou <span className="text-gold-gradient">Coulibaly</span>
                </h1>
                <p className="font-serif italic text-base md:text-lg text-cream-200 mt-1">
                  Développeur PHP / Symfony & Automatisation IA
                </p>
              </div>
            </div>

            <div className="space-y-1.5 font-mono text-xs text-cream-100/70 shrink-0 border-l-2 border-gold-500/30 pl-4">
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gold-400" />
                <span>mrcoulibaly0102@gmail.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gold-400" />
                <span>+225 07 68 23 05 22</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                <span>Abidjan, Côte d’Ivoire</span>
              </p>
            </div>
          </div>

          {/* Profil Resume */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-gold-400 mb-2 flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              <span>Résumé Professionnel</span>
            </h2>
            <p className="text-sm text-cream-100/80 leading-relaxed font-sans p-5 rounded-2xl bg-charcoal-950 border border-gold-500/15">
              Développeur autodidacte passionné, spécialisé dans l’architecture backend sous PHP 8 & Symfony et l’automatisation intelligente (Claude Code, N8N, Docker, MySQL). Diplômé d'un BT en Électronique et certifié Arduino Uno, j'associe la rigueur des systèmes embarqués hardware avec l'agilité logicielle moderne.
            </p>
          </div>

          {/* Core Competencies Matrix */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-gold-400 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Compétences Techniques Clés</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs">
              {[
                'PHP 8 / Symfony 6-7',
                'Automatisation N8N',
                'Claude Code & IA',
                'Docker & Compose',
                'MySQL & ORM Doctrine',
                'IoT & Arduino (C++)',
              ].map((skill, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-charcoal-950 border border-gold-500/20 text-cream-100 flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Section */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-gold-400 mb-4 flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              <span>Expériences Principales</span>
            </h2>
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-charcoal-950 border border-gold-500/15">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-sm text-cream-100">
                    Développeur PHP / Symfony & Consultant Automatisation IA
                  </h3>
                  <span className="font-mono text-xs text-gold-400">2023 - Présent</span>
                </div>
                <p className="text-xs text-cream-100/60 font-mono mb-2">Projets & Solutions Métiers Indépendantes</p>
                <p className="text-xs text-cream-100/80 leading-relaxed">
                  Conception d'architectures backend Symfony, conteneurisation Docker, création de pipelines N8N connectés aux APIs d'IA (Claude Code) et gestion de bases de données relationnelles MySQL.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-charcoal-950 border border-gold-500/15">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-sm text-cream-100">
                    Spécialiste Prototypage IoT & Intégration Hardware
                  </h3>
                  <span className="font-mono text-xs text-gold-400">2024 (Décembre)</span>
                </div>
                <p className="text-xs text-cream-100/60 font-mono mb-2">Système Embarqué & Certification Arduino Uno</p>
                <p className="text-xs text-cream-100/80 leading-relaxed">
                  Programmation C/C++ sur microcontrôleurs Arduino Uno, lecture de capteurs et liaison avec des serveurs PHP/MySQL via des APIs REST.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-charcoal-950 border border-gold-500/15">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-sm text-cream-100">
                    Formation Autodidacte et Certifications Web
                  </h3>
                  <span className="font-mono text-xs text-gold-400">2020 - 2025</span>
                </div>
                <p className="text-xs text-cream-100/60 font-mono mb-2">Mimo.org & SoloLearn</p>
                <p className="text-xs text-cream-100/80 leading-relaxed">
                  Apprentissage intensif des algorithmes, de la POO et de l'intégration web moderne avec validation de parcours certifiants.
                </p>
              </div>
            </div>
          </div>

          {/* Education Section */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-gold-400 mb-4 flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>Formations & Diplômes</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-charcoal-950 border border-gold-500/15">
                <span className="font-mono text-[10px] text-gold-400">Décembre 2024</span>
                <h4 className="font-bold text-xs text-cream-100 mt-1">Certificat Arduino Uno</h4>
                <p className="text-[11px] text-cream-100/60">IoT & Microcontrôleurs</p>
              </div>

              <div className="p-4 rounded-2xl bg-charcoal-950 border border-gold-500/15">
                <span className="font-mono text-[10px] text-gold-400">2020 - 2025</span>
                <h4 className="font-bold text-xs text-cream-100 mt-1">Certificats Web Dev</h4>
                <p className="text-[11px] text-cream-100/60">Mimo.org & SoloLearn</p>
              </div>

              <div className="p-4 rounded-2xl bg-charcoal-950 border border-gold-500/15">
                <span className="font-mono text-[10px] text-gold-400">2017 - 2018</span>
                <h4 className="font-bold text-xs text-cream-100 mt-1">BT Électronique</h4>
                <p className="text-[11px] text-cream-100/60">Diplôme d'État Technique</p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Actions inside Modal */}
        <div className="p-6 border-t border-gold-500/20 bg-charcoal-950/80 flex items-center justify-between shrink-0">
          <p className="text-xs font-mono text-cream-100/50">
            Document généré pour Mamadou Coulibaly
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-charcoal-800 border border-gold-500/30 text-cream-100 text-xs font-mono hover:bg-charcoal-700"
            >
              Fermer
            </button>
            <button
              onClick={handleDownloadPdf}
              className="btn-magnetic px-6 py-2.5 rounded-full bg-gold-500 text-charcoal-950 font-bold text-xs uppercase tracking-wider shadow-lg"
            >
              Télécharger PDF
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
