import React from 'react';
import { ScreenType } from '../../types';
import { BottomNav } from '../BottomNav';
import {
  QrCode,
  Menu,
  ShoppingCart,
  Link as LinkIcon,
  Users,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
} from 'lucide-react';

interface LandingScreenProps {
  onNavigate: (screen: ScreenType) => void;
  isMobileContainer?: boolean;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({
  onNavigate,
  isMobileContainer = false,
}) => {
  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 flex flex-col justify-between">
      {/* App Top Bar */}
      <header className="bg-[#0a0a0a]/90 backdrop-blur-md px-5 py-3.5 border-b border-slate-800/80 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-600/30">
            <QrCode className="w-4 h-4" />
          </div>
          <span className="font-bold text-white text-lg tracking-tight">QRLink</span>
        </div>

        <button
          onClick={() => onNavigate('auth')}
          className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors border border-slate-800/60"
          title="Menu & Connexion"
        >
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="max-w-xl mx-auto w-full px-4 sm:px-6 py-8 space-y-10">
        {/* HERO SECTION */}
        <section className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400">
            <Sparkles className="w-3.5 h-3.5" /> Écosystème Connecté Haute Performance
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Votre présence en ligne, un seul scan
          </h1>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-md mx-auto">
            Simplifiez vos échanges professionnels. Une carte physique qui connecte vos contacts à l'ensemble de vos réseaux et coordonnées en un instant.
          </p>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('pricing')}
              id="cta-view-pricing"
              className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all active:scale-[0.98] border border-indigo-500"
            >
              Voir les tarifs
            </button>
          </div>
        </section>

        {/* HERO CARD & PHONE IMAGE / MOCKUP TEASER (Bento Card) */}
        <div
          onClick={() => onNavigate('mockup')}
          className="cursor-pointer group relative bg-[#111111] rounded-[2rem] p-6 border border-slate-800 shadow-xl hover:border-slate-700 transition-all text-center"
        >
          <div className="relative mx-auto max-w-sm rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-[#161618] p-3">
            <div className="aspect-[4/3] bg-gradient-to-br from-slate-900 via-[#101015] to-[#0a0a0e] rounded-xl flex items-center justify-center p-4 relative overflow-hidden border border-slate-800/80">
              {/* Mini visual mockup inside */}
              <div className="flex items-center justify-center -space-x-8 transform rotate-3 group-hover:rotate-0 transition-transform duration-300">
                {/* Physical Card */}
                <div className="w-36 aspect-[1.75/1] bg-white rounded-lg shadow-2xl border border-gray-200 p-2 flex flex-col justify-between -rotate-12">
                  <div className="flex justify-between items-start">
                    <div className="w-8 h-8 bg-indigo-600 p-0.5 rounded-md flex items-center justify-center text-white">
                      <QrCode className="w-6 h-6" />
                    </div>
                    <span className="text-[7px] font-bold text-indigo-900 uppercase">Nexus Card</span>
                  </div>
                  <div className="text-[6px] text-gray-800 font-mono">
                    <p className="font-bold">JOHN DOE</p>
                    <p>DESIGN & STRATEGY</p>
                  </div>
                </div>

                {/* Smartphone */}
                <div className="w-32 h-44 bg-[#0c0c0e] rounded-2xl p-1.5 shadow-2xl border-2 border-slate-700 rotate-6">
                  <div className="w-full h-full bg-[#141416] rounded-xl p-1.5 flex flex-col items-center text-center border border-slate-800">
                    <div className="w-full h-8 bg-indigo-600 rounded-t-lg -mt-1.5 -mx-1.5 mb-1" />
                    <div className="w-7 h-7 rounded-full border-2 border-[#141416] shadow -mt-4 mb-0.5 overflow-hidden bg-slate-800">
                      <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150"
                        alt="Avatar"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-[7px] font-bold text-white">John Doe</p>
                    <p className="text-[5px] text-slate-400">Creative Director</p>
                    <div className="w-full space-y-1 mt-1.5">
                      <div className="h-2 bg-[#1f1f23] rounded text-[5px] flex items-center justify-center text-indigo-300 font-medium">
                        Instagram • @johndoe
                      </div>
                      <div className="h-2 bg-[#1f1f23] rounded text-[5px] flex items-center justify-center text-emerald-400 font-medium">
                        WhatsApp • Contact
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="text-xs text-indigo-400 font-medium mt-3.5 flex items-center justify-center gap-1.5">
            <span>Cliquez pour explorer la carte interactive 3D</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </p>
        </div>

        {/* SECTION: COMMENT ÇA MARCHE (Bento Multi-Block) */}
        <section className="bg-[#111111] rounded-[2rem] p-6 sm:p-8 space-y-6 border border-slate-800 shadow-xl">
          <h2 className="text-xl sm:text-2xl font-bold text-center text-white tracking-tight">Comment ça marche</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {/* Step 1 */}
            <div className="bg-[#161618] p-5 rounded-2xl border border-slate-800/90 flex flex-col items-center text-center space-y-2.5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shadow-inner">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <h3 className="text-xs font-semibold text-white">Commandez votre carte personnalisée</h3>
              <p className="text-[11px] text-slate-400">Choose your design and finish.</p>
            </div>

            {/* Step 2 */}
            <div className="bg-[#161618] p-5 rounded-2xl border border-slate-800/90 flex flex-col items-center text-center space-y-2.5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shadow-inner">
                <LinkIcon className="w-5 h-5" />
              </div>
              <h3 className="text-xs font-semibold text-white">Un QR unique renvoie vers vos réseaux</h3>
              <p className="text-[11px] text-slate-400">Link all your profiles in one place.</p>
            </div>

            {/* Step 3 */}
            <div className="bg-[#161618] p-5 rounded-2xl border border-slate-800/90 flex flex-col items-center text-center space-y-2.5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shadow-inner">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-xs font-semibold text-white">Vos contacts choisissent où vous joindre</h3>
              <p className="text-[11px] text-slate-400">They scan, they connect, no app required.</p>
            </div>
          </div>
        </section>

        {/* SECTION: NOS TARIFS TEASER (Bento Tier Grid) */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-center text-white tracking-tight">Nos Tarifs</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 1. Gratuit */}
            <div className="bg-[#111111] rounded-[2rem] p-6 border border-slate-800 shadow-xl space-y-4 flex flex-col justify-between">
              <div>
                <p className="text-xs text-slate-400 font-medium">L'essentiel</p>
                <h3 className="text-3xl font-extrabold text-white mt-1">Gratuit</h3>
                <div className="flex items-center space-x-2 text-xs text-slate-300 mt-3">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <span>Card + Digital Profile</span>
                </div>
              </div>
              <button
                onClick={() => onNavigate('dashboard')}
                className="w-full py-3 bg-[#18181b] hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white font-semibold text-xs rounded-xl transition-colors"
              >
                Commencer
              </button>
            </div>

            {/* 2. Pro (Indigo Card with "Le plus populaire") */}
            <div className="bg-indigo-600 text-white rounded-[2rem] p-6 shadow-xl shadow-indigo-600/30 space-y-4 relative overflow-hidden flex flex-col justify-between border border-indigo-500">
              <div className="absolute top-0 right-1/2 translate-x-1/2 bg-indigo-900/90 text-indigo-200 text-[9px] font-bold uppercase px-3 py-1 rounded-b-xl tracking-wider border-b border-indigo-400/30">
                Le plus populaire
              </div>

              <div className="pt-3">
                <p className="text-xs text-indigo-200 font-medium">Pro</p>
                <div className="flex items-baseline space-x-1 mt-1">
                  <span className="text-4xl font-extrabold">9€</span>
                  <span className="text-xs text-indigo-200">/mois</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-indigo-100 mt-3">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Premium card + Analytics</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate('pricing')}
                className="w-full py-3 bg-white text-indigo-900 hover:bg-indigo-50 font-bold text-xs rounded-xl shadow-md transition-colors"
              >
                Choisir Pro
              </button>
            </div>

            {/* 3. Sur mesure */}
            <div className="bg-[#111111] rounded-[2rem] p-6 border border-slate-800 shadow-xl space-y-4 flex flex-col justify-between">
              <div>
                <p className="text-xs text-slate-400 font-medium">Sur mesure</p>
                <h3 className="text-3xl font-extrabold text-white mt-1">Devis</h3>
                <div className="flex items-center space-x-2 text-xs text-slate-300 mt-3">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <span>Custom branding + Teams</span>
                </div>
              </div>
              <button
                onClick={() => onNavigate('pricing')}
                className="w-full py-3 bg-[#18181b] hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white font-semibold text-xs rounded-xl transition-colors"
              >
                Nous contacter
              </button>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="text-center pt-8 pb-4 space-y-3 text-xs text-slate-500 border-t border-slate-800/80">
          <p className="font-bold text-white text-sm">QRLink Bento Suite</p>
          <div className="flex items-center justify-center space-x-4">
            <button onClick={() => alert('Politique de confidentialité')} className="hover:text-slate-300 hover:underline">
              Privacy
            </button>
            <button onClick={() => alert('Conditions générales')} className="hover:text-slate-300 hover:underline">
              Terms
            </button>
            <button onClick={() => alert('Support technique : support@qrlink.pro')} className="hover:text-slate-300 hover:underline">
              Support
            </button>
          </div>
          <p className="text-[11px] text-slate-600">© 2026 QRLink Pro. All rights reserved.</p>
        </footer>
      </main>

      {/* Persistent Bottom Navigation */}
      <div className="sticky bottom-0 z-30 bg-[#0d0d0d] border-t border-slate-800">
        <BottomNav currentScreen="landing" onSelectScreen={onNavigate} variant="qrlink" />
      </div>
    </div>
  );
};
