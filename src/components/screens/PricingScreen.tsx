import React, { useState } from 'react';
import { ScreenType } from '../../types';
import { BottomNav } from '../BottomNav';
import {
  QrCode,
  CheckCircle2,
  MessageSquare,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PricingScreenProps {
  onNavigate: (screen: ScreenType) => void;
}

export const PricingScreen: React.FC<PricingScreenProps> = ({ onNavigate }) => {
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'pro' | 'business'>('pro');
  const [showContactModal, setShowContactModal] = useState(false);

  const handleSelectPlan = (plan: 'starter' | 'pro' | 'business') => {
    setSelectedPlan(plan);
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
    if (plan === 'starter' || plan === 'pro') {
      setTimeout(() => onNavigate('dashboard'), 600);
    } else {
      setShowContactModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 flex flex-col justify-between">
      {/* Header with CardFlow logo + profile avatar */}
      <header className="bg-[#0a0a0a]/90 backdrop-blur-md px-5 py-3.5 border-b border-slate-800/80 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-600/30">
            <QrCode className="w-4 h-4" />
          </div>
          <span className="font-bold text-white text-lg tracking-tight">CardFlow</span>
        </div>

        <button
          onClick={() => onNavigate('public_profile')}
          className="w-8 h-8 rounded-full overflow-hidden border border-slate-700 hover:ring-2 hover:ring-indigo-500 transition-all"
        >
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150"
            alt="User avatar"
            className="w-full h-full object-cover"
          />
        </button>
      </header>

      {/* Main Container */}
      <main className="max-w-xl mx-auto w-full px-4 py-8 space-y-8">
        {/* TITLE & INTRO */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400">
            <Sparkles className="w-3.5 h-3.5" /> Forfaits & Tarification Flexible
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Nos Tarifs
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm mx-auto">
            Des solutions adaptées à chaque étape de votre croissance. Choisissez le plan qui correspond le mieux à vos besoins de réseautage professionnel.
          </p>
        </div>

        {/* PRICING CARDS LIST (Bento Cards) */}
        <div className="space-y-5">
          {/* 1. STARTER - GRATUIT */}
          <div className="bg-[#111111] rounded-[2rem] p-6 border border-slate-800 shadow-xl space-y-5">
            <div>
              <p className="text-sm font-bold text-slate-400">Starter</p>
              <h2 className="text-3xl font-extrabold text-white mt-1">Gratuit</h2>
              <p className="text-xs text-slate-400 mt-1">L'essentiel pour démarrer votre réseau digital.</p>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Design simple et épuré</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>1 réseau social affiché</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Code QR standard</span>
              </div>
            </div>

            <button
              onClick={() => handleSelectPlan('starter')}
              id="select-starter-plan"
              className="w-full py-3 bg-[#18181b] border border-slate-800 text-slate-200 hover:text-white hover:bg-slate-800 font-semibold text-xs rounded-xl transition-colors active:scale-[0.98]"
            >
              Commencer
            </button>
          </div>

          {/* 2. PRO - 12€/MOIS (FEATURED WITH INDIGO BORDER & "LE PLUS CHOISI" BADGE) */}
          <div className="bg-[#13131a] rounded-[2rem] p-6 border-2 border-indigo-500 shadow-2xl shadow-indigo-600/15 space-y-5 relative">
            {/* Top Center Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider px-4 py-0.5 rounded-full shadow-lg shadow-indigo-600/40 border border-indigo-400/40">
              LE PLUS CHOISI
            </div>

            <div>
              <p className="text-sm font-bold text-indigo-400">Pro</p>
              <div className="flex items-baseline space-x-1 mt-1">
                <span className="text-3xl sm:text-4xl font-extrabold text-white">12€</span>
                <span className="text-xs text-slate-400 font-medium">/mois</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Pour les professionnels actifs et les entrepreneurs.</p>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="font-semibold text-white">Design personnalisé Bento</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Jusqu'à 5 réseaux sociaux</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Tableau de bord personnel avec scans</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Statistiques de scan en direct</span>
              </div>
            </div>

            <button
              onClick={() => handleSelectPlan('pro')}
              id="select-pro-plan"
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-600/40 transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 border border-indigo-500"
            >
              <span>Choisir Pro</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 3. BUSINESS - SUR MESURE */}
          <div className="bg-[#111111] rounded-[2rem] p-6 border border-slate-800 shadow-xl space-y-5">
            <div>
              <p className="text-sm font-bold text-slate-400">Business</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Sur mesure</h2>
              <p className="text-xs text-slate-400 mt-1">Pour les équipes et les entreprises qui souhaitent uniformiser leur image.</p>
            </div>

            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Commandes groupées</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Branding uniforme</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Tarification au volume</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Tableau de bord admin équipe</span>
              </div>
            </div>

            <button
              onClick={() => handleSelectPlan('business')}
              id="select-business-plan"
              className="w-full py-3 bg-[#18181b] hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white font-semibold text-xs rounded-xl transition-colors active:scale-[0.98]"
            >
              Contacter l'équipe
            </button>
          </div>

          {/* 4. QUESTIONS CARD */}
          <div className="bg-[#111111] rounded-[2rem] p-6 border border-slate-800 shadow-xl text-center space-y-3">
            <h3 className="text-base font-bold text-white">Vous avez des questions ?</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Notre équipe est là pour vous aider à choisir la meilleure solution pour votre réseau.
            </p>
            <div className="pt-1">
              <button
                onClick={() => setShowContactModal(true)}
                className="inline-flex items-center justify-center space-x-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 py-2 px-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Parler avec un expert</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Contact Expert Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#111111] rounded-[2rem] p-6 max-w-sm w-full space-y-4 shadow-2xl border border-slate-800 animate-in fade-in zoom-in-95 duration-200 text-slate-100">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-white text-base">Parler avec un expert Nexus</h3>
                <p className="text-xs text-slate-400">Conseils personnalisés pour votre équipe ou entreprise</p>
              </div>
              <button
                onClick={() => setShowContactModal(false)}
                className="text-slate-400 hover:text-white text-sm font-bold p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-medium text-slate-300 mb-1">Votre Nom & Entreprise</label>
                <input
                  type="text"
                  defaultValue="Alex Rivers - Tech Solutions"
                  className="w-full p-2.5 bg-[#18181b] border border-slate-800 rounded-xl text-xs text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-300 mb-1">Votre Email Professionnel</label>
                <input
                  type="email"
                  defaultValue="alex.rivers@tech.com"
                  className="w-full p-2.5 bg-[#18181b] border border-slate-800 rounded-xl text-xs text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-300 mb-1">Nombre estimé de cartes</label>
                <select className="w-full p-2.5 bg-[#18181b] border border-slate-800 rounded-xl text-xs text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none">
                  <option>1 à 5 cartes</option>
                  <option>5 à 25 cartes (PME)</option>
                  <option>25 à 100 cartes (Grande Équipe)</option>
                  <option>+100 cartes (Entreprise)</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowContactModal(false)}
                className="flex-1 py-2.5 border border-slate-800 bg-[#18181b] rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800"
              >
                Annuler
              </button>
              <button
                onClick={() => {
                  setShowContactModal(false);
                  confetti({ particleCount: 50, spread: 60 });
                  alert('Votre demande a bien été envoyée ! Un expert Nexus vous contactera sous 24h.');
                }}
                className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-500 shadow-md shadow-indigo-600/30 border border-indigo-500"
              >
                Envoyer ma demande
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CardFlow Bottom Navigation */}
      <div className="sticky bottom-0 z-30 bg-[#0d0d0d] border-t border-slate-800">
        <BottomNav currentScreen="pricing" onSelectScreen={onNavigate} variant="cardflow" />
      </div>
    </div>
  );
};
