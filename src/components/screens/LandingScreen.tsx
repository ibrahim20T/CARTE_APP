import React from 'react';
import { ScreenType, User } from '../../types';
import {
  QrCode,
  Sparkles,
  ArrowRight,
  Check,
  X,
  Users,
  ShieldCheck,
  Zap,
  BarChart3,
  Layers,
  Building2,
  Lock,
  Star,
  Crown,
  ChevronRight,
  Smartphone,
} from 'lucide-react';

interface LandingScreenProps {
  onNavigate: (screen: ScreenType) => void;
  currentUser?: User | null;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({
  onNavigate,
  currentUser,
}) => {
  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 flex flex-col justify-between selection:bg-indigo-600 selection:text-white">
      {/* Top Brand Hero Navigation */}
      <header className="bg-[#0a0a0a]/90 backdrop-blur-md px-4 sm:px-8 py-3.5 border-b border-slate-800/80 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-600/30">
              <QrCode className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-white text-base tracking-tight">VORTEX QR</span>
              <span className="hidden sm:inline-block ml-2 text-[10px] uppercase font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
                Cartes & Profils Connectés
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3 text-xs">
            <button
              onClick={() => onNavigate('pricing')}
              id="landing-nav-pricing-btn"
              className="px-3.5 py-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 font-medium transition-colors border border-transparent hover:border-slate-800"
            >
              Tarifs
            </button>
            <button
              onClick={() => onNavigate('public_profile')}
              id="landing-nav-demo-btn"
              className="px-3.5 py-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 font-medium transition-colors border border-transparent hover:border-slate-800 hidden sm:block"
            >
              Démo Publique
            </button>
            <button
              onClick={() => onNavigate(currentUser ? 'dashboard' : 'auth')}
              id="landing-nav-cta-btn"
              className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-md shadow-indigo-600/30 transition-all active:scale-[0.98] border border-indigo-500 flex items-center gap-1.5"
            >
              <span>{currentUser ? 'Mon Dashboard' : 'Espace Client'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-16">
        {/* HERO SECTION */}
        <section className="text-center space-y-5 max-w-3xl mx-auto pt-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-semibold text-indigo-300">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>La nouvelle référence du networking professionnel</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
            Vos cartes physiques,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-200 to-purple-400">
              un QR code intelligent.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Simplifiez vos échanges en entreprise et salons. Une carte physique connectée qui redirige instantanément vos interlocuteurs vers l'ensemble de vos réseaux et coordonnées en un seul scan.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
            <button
              onClick={() => onNavigate('pricing')}
              id="hero-cta-pricing"
              className="w-full sm:w-auto px-7 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-sm shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all active:scale-[0.98] border border-indigo-400 flex items-center justify-center gap-2"
            >
              <span>Découvrir nos 3 formules</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('public_profile')}
              id="hero-cta-demo"
              className="w-full sm:w-auto px-6 py-3.5 bg-[#121215] hover:bg-slate-800 text-slate-300 hover:text-white font-semibold rounded-xl text-sm border border-slate-800 transition-colors flex items-center justify-center gap-2"
            >
              <Smartphone className="w-4 h-4 text-indigo-400" />
              <span>Tester la page publique /u/</span>
            </button>
          </div>
        </section>

        {/* VISUAL INTERACTIVE PREVIEW */}
        <section
          onClick={() => onNavigate('public_profile')}
          className="group cursor-pointer bg-[#0f0f12] rounded-[2.5rem] p-6 sm:p-10 border border-slate-800/90 shadow-2xl hover:border-indigo-500/40 transition-all relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-300 text-xs font-semibold">
                <Zap className="w-3.5 h-3.5" />
                <span>Expérience sans friction</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Zéro application à télécharger pour vos contacts
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Votre interlocuteur approche son smartphone ou scanne votre QR code : il accède immédiatement à votre fiche profil hébergée sur <span className="text-white font-mono font-semibold">/u/[votre-slug]</span>.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-[#16161a] rounded-xl border border-slate-800">
                  <div className="text-indigo-400 font-bold text-lg">100%</div>
                  <div className="text-[11px] text-slate-400">Compatible iOS & Android</div>
                </div>
                <div className="p-3 bg-[#16161a] rounded-xl border border-slate-800">
                  <div className="text-emerald-400 font-bold text-lg">Temps réel</div>
                  <div className="text-[11px] text-slate-400">Mise à jour instantanée</div>
                </div>
              </div>
            </div>

            {/* Interactive Preview Mockup */}
            <div className="bg-[#141418] rounded-2xl p-5 border border-slate-800 shadow-2xl flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-0.5 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200"
                  alt="Avatar démo"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Alexandre Martin</h3>
                <p className="text-xs text-indigo-400 font-medium">Directeur Commercial • NexaCorp</p>
              </div>
              <div className="w-full max-w-xs space-y-2 pt-1">
                <div className="p-2.5 bg-[#1c1c22] rounded-xl text-xs font-semibold text-slate-200 border border-slate-700/80 flex items-center justify-between">
                  <span>Instagram • @alex.martin</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </div>
                <div className="p-2.5 bg-[#1c1c22] rounded-xl text-xs font-semibold text-slate-200 border border-slate-700/80 flex items-center justify-between">
                  <span>LinkedIn • Alexandre Martin</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </div>
              </div>
              <p className="text-[10px] text-indigo-400 flex items-center gap-1 pt-1 font-medium">
                <span>Cliquez pour tester l'interface complète</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </p>
            </div>
          </div>
        </section>

        {/* SECTION: LES 3 FORMULES TARIFS (STARTER, PRO, BUSINESS) */}
        <section className="space-y-8" id="formules">
          <div className="text-center space-y-2.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[11px] font-bold uppercase tracking-wider text-indigo-400">
              Offres & Abonnements
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              3 Formules conçues pour chaque besoin
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
              Du profil essentiel individuel aux déploiements d'équipes avec charte graphique unifiée.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1. FORMULE STARTER */}
            <div className="bg-[#0f0f12] rounded-[2rem] p-6 sm:p-7 border border-slate-800 shadow-xl flex flex-col justify-between space-y-6 hover:border-slate-700 transition-all">
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Formule</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                      Individuel
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-white">Starter</h3>
                  <p className="text-xs text-slate-400">L'essentiel pour débuter votre présence connectée.</p>
                </div>

                <div className="flex items-baseline space-x-1">
                  <span className="text-4xl font-black text-white">0€</span>
                  <span className="text-xs text-slate-400">/ gratuit</span>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-300 pt-2 border-t border-slate-800/80">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>1 seul lien</strong> actif affiché sur votre profil</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Page publique hébergée <span className="text-slate-400 font-mono text-[11px]">/u/[slug]</span></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>QR Code standard avec scans illimités</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-slate-400">
                    <Lock className="w-4 h-4 text-amber-400/90 shrink-0 mt-0.5" />
                    <span><strong>Pas d'accès au dashboard</strong> d'édition</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => onNavigate('pricing')}
                id="starter-plan-cta"
                className="w-full py-3 bg-[#18181c] hover:bg-slate-800 text-slate-200 hover:text-white rounded-xl text-xs font-bold border border-slate-800 transition-colors"
              >
                Démarrer en Starter
              </button>
            </div>

            {/* 2. FORMULE PRO (WITH "LE PLUS CHOISI" BADGE) */}
            <div className="bg-gradient-to-b from-indigo-950/40 via-[#13121d] to-[#0f0f12] rounded-[2rem] p-6 sm:p-7 border-2 border-indigo-500 shadow-2xl shadow-indigo-950/60 flex flex-col justify-between space-y-6 relative">
              {/* Badge "Le plus choisi" */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white text-[10px] font-black uppercase tracking-wider px-4 py-1 rounded-full shadow-lg shadow-indigo-600/40 border border-indigo-300/40 flex items-center gap-1">
                <Star className="w-3 h-3 fill-white" />
                <span>LE PLUS CHOISI</span>
              </div>

              <div className="space-y-4 pt-1">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Formule</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      Professionnel
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-white">Pro</h3>
                  <p className="text-xs text-slate-300">Pour les indépendants et créateurs actifs.</p>
                </div>

                <div className="flex items-baseline space-x-1">
                  <span className="text-4xl font-black text-white">29€</span>
                  <span className="text-xs text-indigo-300">/ mois</span>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-200 pt-2 border-t border-indigo-500/30">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <span><strong>Jusqu'à 5 liens</strong> configurables</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Accès complet au dashboard</strong> d'édition</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <span>Personnalisation nom, bio, photo et slug</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <span>Suivi des scans mensuels & historique en direct</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <span>QR Code haute définition téléchargeable</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => onNavigate('pricing')}
                id="pro-plan-cta"
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/40 border border-indigo-400 transition-all active:scale-[0.98] flex items-center justify-center gap-1.5"
              >
                <span>Choisir la formule Pro</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* 3. FORMULE BUSINESS (TEAMS, BRANDING, DEGRESSIF) */}
            <div className="bg-[#0f0f12] rounded-[2rem] p-6 sm:p-7 border border-purple-500/40 shadow-xl flex flex-col justify-between space-y-6 hover:border-purple-500/70 transition-all">
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Formule</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      Équipes & PME
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-white">Business</h3>
                  <p className="text-xs text-slate-400">Pour équiper vos collaborateurs avec une charte unifiée.</p>
                </div>

                <div className="space-y-0.5">
                  <div className="text-2xl sm:text-3xl font-black text-purple-300">Tarif Dégressif</div>
                  <p className="text-[11px] text-slate-400 font-medium">Selon le volume de cartes commandées</p>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-300 pt-2 border-t border-slate-800/80">
                  <li className="flex items-start gap-2.5">
                    <Crown className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span><strong>Conçu pour les équipes</strong> & collaborateurs</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span><strong>Image de marque commune</strong> (charte, logo et charte partagés)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span><strong>Tarif dégressif au volume</strong> (dès 14€/carte)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>Dashboard administrateur centralisé</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>Accompagnement graphique & support 24/7</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => onNavigate('pricing')}
                id="business-plan-cta"
                className="w-full py-3 bg-[#1b1526] hover:bg-purple-950/60 text-purple-200 hover:text-white rounded-xl text-xs font-bold border border-purple-500/40 transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Simuler le tarif dégressif</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS (3 STEPS) */}
        <section className="bg-[#0f0f12] rounded-[2.5rem] p-8 sm:p-10 border border-slate-800/80 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Comment ça fonctionne ?</h2>
            <p className="text-xs sm:text-sm text-slate-400">3 étapes simples pour transformer votre networking</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-[#141418] border border-slate-800/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center font-bold text-sm">
                1
              </div>
              <h3 className="font-bold text-white text-sm">Configurez votre carte</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Renseignez vos coordonnées, réseaux et personnalisez votre page publique selon votre formule.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#141418] border border-slate-800/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center font-bold text-sm">
                2
              </div>
              <h3 className="font-bold text-white text-sm">Faites scanner votre QR code</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                En rendez-vous ou événement, vos interlocuteurs scannent sans application avec l'appareil photo.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#141418] border border-slate-800/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center font-bold text-sm">
                3
              </div>
              <h3 className="font-bold text-white text-sm">Mesurez vos connexions</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Suivez en temps réel le nombre de scans réalisés chaque mois directement sur votre dashboard.
              </p>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA BANNER */}
        <section className="p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-r from-indigo-950/50 via-[#161426] to-purple-950/40 border border-indigo-500/40 text-center space-y-5 shadow-2xl">
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Prêt à passer au networking intelligent ?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Rejoignez des centaines de professionnels et équipes qui modernisent leur image avec VORTEX QR.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('pricing')}
              className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-indigo-600/40 border border-indigo-400 transition-all active:scale-[0.98]"
            >
              Consulter la grille tarifaire complète
            </button>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#08080a] border-t border-slate-800/80 py-8 px-4 text-center text-xs text-slate-500 space-y-3">
        <div className="flex items-center justify-center space-x-2">
          <QrCode className="w-4 h-4 text-indigo-400" />
          <span className="font-bold text-white">VORTEX QR</span>
          <span>— Solution SaaS Cartes & Profils Connectés</span>
        </div>
        <div className="flex items-center justify-center space-x-4 text-slate-400">
          <button onClick={() => onNavigate('landing')} className="hover:text-white transition-colors">Accueil</button>
          <button onClick={() => onNavigate('pricing')} className="hover:text-white transition-colors">Tarifs</button>
          <button onClick={() => onNavigate('public_profile')} className="hover:text-white transition-colors">Démo Publique</button>
          <button onClick={() => onNavigate('auth')} className="hover:text-white transition-colors">Espace Client</button>
        </div>
        <p className="text-[11px] text-slate-600">© 2026 VORTEX QR. Tous droits réservés.</p>
      </footer>
    </div>
  );
};
