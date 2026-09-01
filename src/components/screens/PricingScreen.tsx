import React, { useState } from 'react';
import { ScreenType, User, FormuleType } from '../../types';
import {
  QrCode,
  Check,
  X,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Star,
  Crown,
  Users,
  Building2,
  Lock,
  Layers,
  HelpCircle,
  Calculator,
  MessageSquare,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { getEffectiveFormule } from '../../utils/formuleHelper';

interface PricingScreenProps {
  onNavigate: (screen: ScreenType) => void;
  currentUser?: User | null;
  onUpgradeFormule?: (formule: FormuleType) => void;
}

export const PricingScreen: React.FC<PricingScreenProps> = ({
  onNavigate,
  currentUser,
  onUpgradeFormule,
}) => {
  const currentFormule = getEffectiveFormule(currentUser);
  const [teamCardsCount, setTeamCardsCount] = useState<number>(10);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  // Business Tier Pricing Calculation (Dégressif)
  const calculateBusinessPrice = (count: number) => {
    if (count <= 5) {
      return { unitPrice: 25, discountPercent: 0 };
    } else if (count <= 20) {
      return { unitPrice: 19, discountPercent: 24 };
    } else if (count <= 50) {
      return { unitPrice: 14, discountPercent: 44 };
    } else {
      return { unitPrice: 9, discountPercent: 64 };
    }
  };

  const currentBusinessPricing = calculateBusinessPrice(teamCardsCount);
  const monthlyTotal = teamCardsCount * currentBusinessPricing.unitPrice;

  const handleSelectFormule = (formule: FormuleType) => {
    confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
    if (onUpgradeFormule && currentUser) {
      onUpgradeFormule(formule);
      setTimeout(() => onNavigate('dashboard'), 500);
    } else {
      // User is not logged in: navigate to auth or dashboard
      onNavigate('auth');
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 flex flex-col justify-between selection:bg-indigo-600 selection:text-white">
      {/* Header Bar */}
      <header className="bg-[#0a0a0a]/90 backdrop-blur-md px-4 sm:px-8 py-3.5 border-b border-slate-800/80 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => onNavigate('landing')}
          >
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-600/30">
              <QrCode className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-white text-base tracking-tight">VORTEX QR</span>
              <span className="hidden sm:inline-block ml-2 text-[10px] uppercase font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
                Grille Tarifaire
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3 text-xs">
            <button
              onClick={() => onNavigate('landing')}
              className="px-3.5 py-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 font-medium transition-colors border border-transparent hover:border-slate-800"
            >
              Accueil
            </button>
            <button
              onClick={() => onNavigate(currentUser ? 'dashboard' : 'auth')}
              className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-md shadow-indigo-600/30 transition-all active:scale-[0.98] border border-indigo-500 flex items-center gap-1.5"
            >
              <span>{currentUser ? 'Mon Dashboard' : 'Connexion'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 space-y-16">
        {/* Title & Introduction */}
        <section className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-300">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Tarification claire, sans engagement</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Des formules adaptées à chaque ambition
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Que vous soyez indépendant débutant ou une entreprise souhaitant équiper des dizaines de collaborateurs, choisissez l'offre VORTEX QR faite pour vous.
          </p>

          {currentUser && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
              <span>Connecté en tant que : <strong className="text-white">{currentUser.email}</strong></span>
              <span className="px-2 py-0.5 rounded-md bg-indigo-600/20 text-indigo-300 font-mono text-[10px] font-bold uppercase border border-indigo-500/30">
                Formule actuelle : {currentFormule}
              </span>
            </div>
          )}
        </section>

        {/* 3 PRICING CARDS (STARTER, PRO, BUSINESS) */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* 1. FORMULE STARTER */}
          <div className="bg-[#0f0f12] rounded-[2.5rem] p-7 border border-slate-800 shadow-xl flex flex-col justify-between space-y-6 hover:border-slate-700 transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Individuel</span>
                  <h2 className="text-2xl font-black text-white mt-0.5">Starter</h2>
                </div>
                {currentUser && currentFormule === 'starter' && (
                  <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-[10px] font-bold uppercase border border-slate-700">
                    Actuel
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline space-x-1">
                  <span className="text-4xl sm:text-5xl font-black text-white">0€</span>
                  <span className="text-xs text-slate-400 font-medium">/ gratuit à vie</span>
                </div>
                <p className="text-xs text-slate-400">Pour tester le QR code avec 1 redirection essentielle.</p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 space-y-3 text-xs text-slate-300">
                <div className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>1 seul lien</strong> actif sur votre page publique</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Page profil hébergée <span className="font-mono text-slate-400">/u/[slug]</span></span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Scans illimités et QR code standard</span>
                </div>
                <div className="flex items-start space-x-2.5 text-slate-400">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span><strong>Pas d'accès au dashboard</strong> d'édition</span>
                </div>
                <div className="flex items-start space-x-2.5 text-slate-400">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>Pas de modification de nom, bio, photo ou slug</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleSelectFormule('starter')}
              id="pricing-btn-starter"
              className={`w-full py-3.5 rounded-xl text-xs font-bold transition-all border ${
                currentUser && currentFormule === 'starter'
                  ? 'bg-slate-900 text-slate-400 border-slate-800 cursor-default'
                  : 'bg-[#16161a] hover:bg-slate-800 text-slate-200 hover:text-white border-slate-700'
              }`}
            >
              {currentUser && currentFormule === 'starter' ? 'Votre formule actuelle' : 'Démarrer avec Starter'}
            </button>
          </div>

          {/* 2. FORMULE PRO (BADGE "LE PLUS CHOISI" INCLUDED) */}
          <div className="bg-gradient-to-b from-indigo-950/50 via-[#13121f] to-[#0f0f12] rounded-[2.5rem] p-7 border-2 border-indigo-500 shadow-2xl shadow-indigo-950/60 flex flex-col justify-between space-y-6 relative">
            {/* Top Center "LE PLUS CHOISI" Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 text-white text-[10px] font-black uppercase tracking-wider px-4 py-1 rounded-full shadow-lg shadow-indigo-600/50 border border-indigo-300/40 flex items-center gap-1.5">
              <Star className="w-3 h-3 fill-white" />
              <span>LE PLUS CHOISI</span>
            </div>

            <div className="space-y-4 pt-1">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider">Professionnel</span>
                  <h2 className="text-2xl font-black text-white mt-0.5">Pro</h2>
                </div>
                {currentUser && currentFormule === 'pro' && (
                  <span className="px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-bold uppercase shadow-sm">
                    Actuel
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline space-x-1">
                  <span className="text-4xl sm:text-5xl font-black text-white">29€</span>
                  <span className="text-xs text-indigo-300 font-medium">/ mois</span>
                </div>
                <p className="text-xs text-slate-300">Pour les indépendants, consultants et créateurs actifs.</p>
              </div>

              <div className="pt-3 border-t border-indigo-500/30 space-y-3 text-xs text-slate-200">
                <div className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span><strong>Jusqu'à 5 liens</strong> configurables & réorganisables</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Accès complet au dashboard</strong> d'édition</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span>Personnalisation nom, bio, photo et <strong>slug unique</strong></span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span>Suivi du <strong>nombre de scans du mois</strong> & statistiques</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span>QR Code Haute Résolution téléchargeable</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleSelectFormule('pro')}
              id="pricing-btn-pro"
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/40 border border-indigo-400 transition-all active:scale-[0.98] flex items-center justify-center gap-1.5"
            >
              <span>{currentUser && currentFormule === 'pro' ? 'Formule PRO active' : 'Choisir la Formule Pro'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 3. FORMULE BUSINESS (TEAMS, COMMON BRANDING, DEGRESSIVE RATE) */}
          <div className="bg-gradient-to-b from-purple-950/40 via-[#14121d] to-[#0f0f12] rounded-[2.5rem] p-7 border-2 border-purple-500/40 shadow-xl flex flex-col justify-between space-y-6 hover:border-purple-500/80 transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-purple-400 uppercase tracking-wider">Équipes & Entreprises</span>
                  <h2 className="text-2xl font-black text-white mt-0.5">Business</h2>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold uppercase border border-purple-500/30">
                  Dégressif
                </span>
              </div>

              <div className="space-y-1">
                <div className="text-3xl sm:text-4xl font-black text-purple-300">
                  Dès 14€ <span className="text-xs text-slate-400 font-normal">/ carte</span>
                </div>
                <p className="text-xs text-slate-300">
                  Conçu pour les équipes avec image de marque uniforme et tarifs dégressifs.
                </p>
              </div>

              <div className="pt-3 border-t border-purple-500/30 space-y-3 text-xs text-slate-200">
                <div className="flex items-start space-x-2.5">
                  <Crown className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span><strong>Conçu pour les équipes</strong> (gestion multi-cartes)</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span><strong>Image de marque commune</strong> (branding, logo & charte partagés)</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span><strong>Tarif dégressif au volume</strong> selon le nombre de cartes</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>Dashboard d'administration d'équipe centralisé</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <Check className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>Support prioritaire & intégration assistée</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowContactModal(true)}
              id="pricing-btn-business"
              className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-purple-600/30 border border-purple-400 transition-all active:scale-[0.98] flex items-center justify-center gap-1.5"
            >
              <Building2 className="w-4 h-4" />
              <span>Simuler le tarif dégressif</span>
            </button>
          </div>
        </section>

        {/* INTERACTIVE BUSINESS SIMULATOR (TARIF DÉGRESSIF) */}
        <section className="bg-[#0f0f12] rounded-[2.5rem] p-6 sm:p-10 border border-slate-800 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-300 text-[11px] font-bold uppercase">
                <Calculator className="w-3.5 h-3.5" /> Simulateur de volume Business
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Calculez votre tarif dégressif pour votre équipe
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Plus vous équipez de collaborateurs, plus le coût unitaire par carte diminue.
              </p>
            </div>

            <button
              onClick={() => setShowContactModal(true)}
              className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold shrink-0 self-start md:self-auto border border-purple-400 transition-all shadow-md"
            >
              Demander un devis sur-mesure
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            {/* Slider & Tier Selector */}
            <div className="lg:col-span-2 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-300">Nombre de collaborateurs / cartes :</span>
                <span className="text-2xl font-black text-indigo-400 font-mono">
                  {teamCardsCount} cartes
                </span>
              </div>

              <input
                type="range"
                min="1"
                max="100"
                value={teamCardsCount}
                onChange={(e) => setTeamCardsCount(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />

              {/* Volume Discount Tiers Visual */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-center text-xs">
                <div
                  onClick={() => setTeamCardsCount(5)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    teamCardsCount <= 5
                      ? 'bg-purple-950/40 border-purple-500 ring-1 ring-purple-500 text-white'
                      : 'bg-[#141418] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="font-bold">1 à 5 cartes</div>
                  <div className="text-[11px] text-purple-300 font-mono">25€ / carte</div>
                </div>

                <div
                  onClick={() => setTeamCardsCount(15)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    teamCardsCount > 5 && teamCardsCount <= 20
                      ? 'bg-purple-950/40 border-purple-500 ring-1 ring-purple-500 text-white'
                      : 'bg-[#141418] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="font-bold">6 à 20 cartes</div>
                  <div className="text-[11px] text-emerald-400 font-mono">19€ / carte (-24%)</div>
                </div>

                <div
                  onClick={() => setTeamCardsCount(35)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    teamCardsCount > 20 && teamCardsCount <= 50
                      ? 'bg-purple-950/40 border-purple-500 ring-1 ring-purple-500 text-white'
                      : 'bg-[#141418] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="font-bold">21 à 50 cartes</div>
                  <div className="text-[11px] text-emerald-400 font-mono">14€ / carte (-44%)</div>
                </div>

                <div
                  onClick={() => setTeamCardsCount(75)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    teamCardsCount > 50
                      ? 'bg-purple-950/40 border-purple-500 ring-1 ring-purple-500 text-white'
                      : 'bg-[#141418] border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="font-bold">+50 cartes</div>
                  <div className="text-[11px] text-emerald-400 font-mono">9€ / carte (-64%)</div>
                </div>
              </div>
            </div>

            {/* Total Calculation Card */}
            <div className="bg-[#14131e] rounded-2xl p-5 border border-purple-500/40 space-y-4 text-center">
              <div className="text-xs font-bold text-purple-300 uppercase tracking-wider">
                Estimation Formule Business
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-black text-white">
                  {monthlyTotal}€ <span className="text-xs text-slate-400 font-normal">/ mois</span>
                </div>
                <div className="text-xs text-emerald-400 font-semibold">
                  Soit {currentBusinessPricing.unitPrice}€ / collaborateur
                </div>
              </div>
              <ul className="text-[11px] text-slate-300 space-y-1.5 text-left pt-2 border-t border-slate-800">
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-purple-400" />
                  <span>Image de marque commune unifiée</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-purple-400" />
                  <span>Dashboard d'administration équipe</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-purple-400" />
                  <span>Rôles & gestion centralisée</span>
                </li>
              </ul>
              <button
                onClick={() => setShowContactModal(true)}
                className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold border border-purple-400 transition-colors"
              >
                Activer pour {teamCardsCount} cartes
              </button>
            </div>
          </div>
        </section>

        {/* FEATURE COMPARISON TABLE */}
        <section className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Tableau comparatif détaillé
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Découvrez en un coup d'œil toutes les différences entre nos 3 formules.
            </p>
          </div>

          <div className="overflow-x-auto rounded-[2rem] border border-slate-800 bg-[#0f0f12] shadow-xl">
            <table className="w-full text-left text-xs border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-800 bg-[#141418] text-slate-300">
                  <th className="p-4 sm:p-5 font-bold">Fonctionnalités</th>
                  <th className="p-4 sm:p-5 font-bold text-center">Starter</th>
                  <th className="p-4 sm:p-5 font-bold text-center text-indigo-300 bg-indigo-950/20 border-x border-indigo-500/20">
                    Pro (Le plus choisi)
                  </th>
                  <th className="p-4 sm:p-5 font-bold text-center text-purple-300">Business</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-slate-300">
                <tr>
                  <td className="p-4 font-semibold text-white">Nombre de liens actifs</td>
                  <td className="p-4 text-center font-bold">1 lien</td>
                  <td className="p-4 text-center font-bold text-indigo-300 bg-indigo-950/10 border-x border-indigo-500/20">
                    5 liens
                  </td>
                  <td className="p-4 text-center font-bold text-purple-300">Illimité / par membre</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Accès au Dashboard d'édition</td>
                  <td className="p-4 text-center text-rose-400 font-semibold">❌ Bloqué</td>
                  <td className="p-4 text-center text-emerald-400 font-semibold bg-indigo-950/10 border-x border-indigo-500/20">
                    ✅ Débloqué complet
                  </td>
                  <td className="p-4 text-center text-emerald-400 font-semibold">
                    ✅ Admin centralisé + Membres
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Personnalisation (Nom, Bio, Photo)</td>
                  <td className="p-4 text-center text-slate-500">❌ Fixé</td>
                  <td className="p-4 text-center text-emerald-400 bg-indigo-950/10 border-x border-indigo-500/20">
                    ✅ Oui
                  </td>
                  <td className="p-4 text-center text-emerald-400">✅ Oui + Validation Admin</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Image de marque commune & Charte</td>
                  <td className="p-4 text-center text-slate-500">❌ Non</td>
                  <td className="p-4 text-center text-slate-500 bg-indigo-950/10 border-x border-indigo-500/20">
                    ❌ Non (Individuel)
                  </td>
                  <td className="p-4 text-center text-purple-300 font-bold">
                    ✅ Oui (Charte partagée)
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Type de tarification</td>
                  <td className="p-4 text-center">0€ (Gratuit)</td>
                  <td className="p-4 text-center font-bold text-indigo-300 bg-indigo-950/10 border-x border-indigo-500/20">
                    29€ / mois
                  </td>
                  <td className="p-4 text-center font-bold text-purple-300">
                    Dégressif selon volume
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">Statistiques de scans</td>
                  <td className="p-4 text-center text-slate-400">Scans illimités</td>
                  <td className="p-4 text-center text-emerald-400 bg-indigo-950/10 border-x border-indigo-500/20">
                    Scans du mois & historique
                  </td>
                  <td className="p-4 text-center text-emerald-400">
                    Analytics équipe complètes
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-white">QR Code Haute Définition</td>
                  <td className="p-4 text-center text-slate-400">Standard</td>
                  <td className="p-4 text-center text-emerald-400 bg-indigo-950/10 border-x border-indigo-500/20">
                    Téléchargement HD
                  </td>
                  <td className="p-4 text-center text-emerald-400">
                    Vectoriel SVG & Impression
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="bg-[#0f0f12] rounded-[2.5rem] p-8 sm:p-10 border border-slate-800 space-y-6">
          <h2 className="text-2xl font-extrabold text-white tracking-tight text-center">
            Questions fréquentes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="p-5 rounded-2xl bg-[#141418] border border-slate-800 space-y-2">
              <h3 className="font-bold text-white text-sm">Puis-je changer de formule à tout moment ?</h3>
              <p className="text-slate-400 leading-relaxed">
                Oui, vous pouvez passer de la formule Starter à la formule Pro ou Business en un clic depuis votre espace. Les changements sont effectifs immédiatement.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#141418] border border-slate-800 space-y-2">
              <h3 className="font-bold text-white text-sm">Comment fonctionne l'image de marque commune en Business ?</h3>
              <p className="text-slate-400 leading-relaxed">
                L'administrateur définit les couleurs de l'entreprise, le logo officiel et les modèles de profils. Chaque collaborateur reçoit une carte harmonisée à la charte.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#141418] border border-slate-800 space-y-2">
              <h3 className="font-bold text-white text-sm">Que se passe-t-il pour mes contacts si je modifie mes liens ?</h3>
              <p className="text-slate-400 leading-relaxed">
                Le QR code imprimé sur votre carte physique ne change jamais ! Dès que vous mettez à jour un lien sur votre dashboard, vos contacts voient instantanément la nouvelle information au scan.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#141418] border border-slate-800 space-y-2">
              <h3 className="font-bold text-white text-sm">Comment fonctionne le tarif dégressif ?</h3>
              <p className="text-slate-400 leading-relaxed">
                Le prix unitaire par collaborateur s'ajuste automatiquement selon les paliers de volume (dès 6 cartes à 19€/m, dès 21 cartes à 14€/m, et +50 cartes à 9€/m).
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* CONTACT / BUSINESS MODAL */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#111115] rounded-[2.5rem] p-6 sm:p-8 max-w-md w-full space-y-5 shadow-2xl border border-purple-500/40 animate-in fade-in zoom-in-95 duration-200 text-slate-100">
            <div className="flex justify-between items-start border-b border-slate-800 pb-3">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold uppercase mb-1">
                  <Crown className="w-3 h-3" /> Devis Équipe & PME
                </div>
                <h3 className="font-extrabold text-white text-lg">Offre Business VORTEX QR</h3>
                <p className="text-xs text-slate-400">Tarif dégressif pour {teamCardsCount} cartes : {monthlyTotal}€/mois</p>
              </div>
              <button
                onClick={() => {
                  setShowContactModal(false);
                  setContactSuccess(false);
                }}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            {contactSuccess ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-white text-base">Demande enregistrée avec succès !</h4>
                <p className="text-xs text-slate-300">
                  Un conseiller VORTEX QR spécialisé équipe vous contactera sous 24h ouvrées avec votre devis détaillé.
                </p>
                <button
                  onClick={() => {
                    setShowContactModal(false);
                    setContactSuccess(false);
                  }}
                  className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold"
                >
                  Fermer
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSuccess(true);
                  confetti({ particleCount: 50, spread: 60 });
                }}
                className="space-y-3.5 text-xs"
              >
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Votre Nom complet</label>
                  <input
                    type="text"
                    required
                    placeholder="ex. Sophie Delorme"
                    defaultValue={currentUser?.name || ''}
                    className="w-full p-2.5 bg-[#18181e] border border-slate-700 rounded-xl text-white outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Nom de l'entreprise</label>
                  <input
                    type="text"
                    required
                    placeholder="ex. NovaTech Conseil"
                    defaultValue={currentUser?.company || ''}
                    className="w-full p-2.5 bg-[#18181e] border border-slate-700 rounded-xl text-white outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Email professionnel</label>
                  <input
                    type="email"
                    required
                    placeholder="sophie@novatech.com"
                    defaultValue={currentUser?.email || ''}
                    className="w-full p-2.5 bg-[#18181e] border border-slate-700 rounded-xl text-white outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Nombre estimé de collaborateurs</label>
                  <input
                    type="number"
                    min="1"
                    value={teamCardsCount}
                    onChange={(e) => setTeamCardsCount(Number(e.target.value))}
                    className="w-full p-2.5 bg-[#18181e] border border-slate-700 rounded-xl text-white font-mono outline-none focus:border-purple-500"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowContactModal(false)}
                    className="flex-1 py-2.5 bg-[#18181c] border border-slate-700 rounded-xl text-slate-300 font-semibold"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl font-bold shadow-lg shadow-purple-600/30 border border-purple-400"
                  >
                    Envoyer ma demande
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-[#08080a] border-t border-slate-800/80 py-8 px-4 text-center text-xs text-slate-500 space-y-3">
        <div className="flex items-center justify-center space-x-2">
          <QrCode className="w-4 h-4 text-indigo-400" />
          <span className="font-bold text-white">VORTEX QR</span>
          <span>— Tarifs et Formules Connectées</span>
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
