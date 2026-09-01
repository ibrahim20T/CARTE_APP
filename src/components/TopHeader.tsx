import React from 'react';
import { ScreenType, User, Card } from '../types';
import {
  QrCode,
  LayoutDashboard,
  UserCheck,
  Eye,
  Smartphone,
  Maximize2,
  Minimize2,
  ExternalLink,
} from 'lucide-react';

interface TopHeaderProps {
  currentScreen: ScreenType;
  onSelectScreen: (screen: ScreenType) => void;
  isMobileFrame: boolean;
  onToggleMobileFrame: () => void;
  currentUser: User | null;
  currentCard: Card | null;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  currentScreen,
  onSelectScreen,
  isMobileFrame,
  onToggleMobileFrame,
  currentUser,
  currentCard,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-slate-800/80 px-3.5 py-2.5 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand & Identity */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30 font-bold">
              <QrCode className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-white text-base tracking-tight">VORTEX QR</span>
                <span className="text-[9px] uppercase font-bold tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full">
                  SaaS Cartes & Profils
                </span>
              </div>
              <p className="text-[10px] text-slate-400 hidden sm:block">
                Cartes personnalisées avec QR code & pages de redirection
              </p>
            </div>
          </div>

          {/* Mobile frame toggle button on small screens */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={onToggleMobileFrame}
              className={`p-2 rounded-xl text-xs font-medium border transition-colors ${
                isMobileFrame
                  ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-300'
                  : 'bg-[#18181b] border-slate-800 text-slate-400 hover:text-white'
              }`}
              title="Basculer format smartphone"
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Core Navigation: Landing, Pricing, Auth, Dashboard, Admin, Public Profile */}
        <div className="w-full md:w-auto overflow-x-auto scrollbar-none py-0.5">
          <div className="flex items-center space-x-1.5 min-w-max">
            {/* Landing Page */}
            <button
              onClick={() => onSelectScreen('landing')}
              id="nav-screen-landing"
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                currentScreen === 'landing'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-bold border border-indigo-500'
                  : 'bg-[#111111] text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800/80'
              }`}
            >
              <span>Accueil</span>
            </button>

            {/* Pricing Page */}
            <button
              onClick={() => onSelectScreen('pricing')}
              id="nav-screen-pricing"
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                currentScreen === 'pricing'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-bold border border-indigo-500'
                  : 'bg-[#111111] text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800/80'
              }`}
            >
              <span>Tarifs</span>
            </button>

            {/* 1. Auth */}
            <button
              onClick={() => onSelectScreen('auth')}
              id="nav-screen-auth"
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                currentScreen === 'auth'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-bold border border-indigo-500'
                  : 'bg-[#111111] text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800/80'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>{currentUser ? 'Compte' : 'Connexion'}</span>
            </button>

            {/* 2. Client Dashboard */}
            <button
              onClick={() => onSelectScreen('dashboard')}
              id="nav-screen-dashboard"
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                currentScreen === 'dashboard'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-bold border border-indigo-500'
                  : 'bg-[#111111] text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800/80'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard Client</span>
              {currentUser && currentUser.role === 'client' && (
                <span className="w-2 h-2 rounded-full bg-emerald-400" title="Connecté" />
              )}
            </button>

            {/* 3. Admin Dashboard (Requested feature) */}
            <button
              onClick={() => onSelectScreen('admin')}
              id="nav-screen-admin"
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                currentScreen === 'admin'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-bold border border-indigo-500'
                  : currentUser?.role === 'admin'
                  ? 'bg-indigo-950/40 text-indigo-300 border border-indigo-500/40 hover:bg-indigo-900/60'
                  : 'bg-[#111111] text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800/80'
              }`}
            >
              <span className="text-[11px]">👑</span>
              <span>Dashboard Admin</span>
              {currentUser?.role === 'admin' && (
                <span className="text-[9px] bg-indigo-500/30 text-indigo-200 px-1.5 py-0.2 rounded-full font-bold">
                  Admin
                </span>
              )}
            </button>

            {/* 4. Public Profile */}
            <button
              onClick={() => onSelectScreen('public_profile')}
              id="nav-screen-public_profile"
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                currentScreen === 'public_profile'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-bold border border-indigo-500'
                  : 'bg-[#111111] text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800/80'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Page Publique</span>
              {currentCard && (
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {currentCard.slug}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile View Toggle */}
        <div className="hidden md:flex items-center space-x-2">
          <button
            onClick={onToggleMobileFrame}
            id="toggle-frame-mode-btn"
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-1.5 ${
              isMobileFrame
                ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 shadow-xs'
                : 'bg-[#111111] border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {isMobileFrame ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-indigo-400" />
                <span>Simulateur Mobile</span>
              </>
            ) : (
              <>
                <Smartphone className="w-3.5 h-3.5" />
                <span>Vue Standard</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
