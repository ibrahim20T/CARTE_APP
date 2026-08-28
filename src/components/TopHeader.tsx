import React from 'react';
import { ScreenType } from '../types';
import {
  Smartphone,
  Layers,
  Sparkles,
  DollarSign,
  UserCheck,
  LayoutDashboard,
  Shield,
  QrCode,
  Eye,
  Maximize2,
  Minimize2,
} from 'lucide-react';

interface TopHeaderProps {
  currentScreen: ScreenType;
  onSelectScreen: (screen: ScreenType) => void;
  isMobileFrame: boolean;
  onToggleMobileFrame: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  currentScreen,
  onSelectScreen,
  isMobileFrame,
  onToggleMobileFrame,
}) => {
  const screens: { id: ScreenType; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'mockup', label: '3D Mockup', icon: <Layers className="w-4 h-4" />, badge: '3D' },
    { id: 'landing', label: 'Landing QRLink', icon: <Sparkles className="w-4 h-4" />, badge: 'Showcase' },
    { id: 'pricing', label: 'Nos Tarifs', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'auth', label: 'Connexion', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'dashboard', label: 'Dashboard Alex', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'public_profile', label: 'Profil Public', icon: <Eye className="w-4 h-4" /> },
    { id: 'admin', label: 'Admin Bento', icon: <Shield className="w-4 h-4" /> },
    { id: 'scanner', label: 'Scanner QR', icon: <QrCode className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-slate-800/80 px-3 py-2.5 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand & switcher title */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30 font-bold">
              <QrCode className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-white text-base tracking-tight">VORTEX.QR</span>
                <span className="text-[9px] uppercase font-bold tracking-widest bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full">
                  BENTO OS
                </span>
              </div>
              <p className="text-[10px] text-slate-400 hidden sm:block">Cartes de visite connectées & écosystème modulaire</p>
            </div>
          </div>

          {/* View mode toggle on mobile */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={onToggleMobileFrame}
              className={`p-2 rounded-xl text-xs font-medium border transition-colors ${
                isMobileFrame
                  ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
              title="Basculer format smartphone"
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Screen selector navigation pills */}
        <div className="w-full md:w-auto overflow-x-auto scrollbar-none py-1">
          <div className="flex items-center space-x-1.5 min-w-max">
            {screens.map((s) => {
              const active = currentScreen === s.id;
              return (
                <button
                  key={s.id}
                  id={`nav-screen-${s.id}`}
                  onClick={() => onSelectScreen(s.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    active
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-semibold border border-indigo-500'
                      : 'bg-[#111111] text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800/80'
                  }`}
                >
                  {s.icon}
                  <span>{s.label}</span>
                  {s.badge && (
                    <span
                      className={`text-[9px] px-1.5 py-0.2 rounded-full font-semibold ${
                        active ? 'bg-white/20 text-white' : 'bg-slate-800 text-indigo-400 border border-slate-700'
                      }`}
                    >
                      {s.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop frame mode toggle */}
        <div className="hidden md:flex items-center space-x-2">
          <button
            onClick={onToggleMobileFrame}
            id="toggle-frame-mode-btn"
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all flex items-center gap-1.5 ${
              isMobileFrame
                ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 shadow-xs'
                : 'bg-[#111111] border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {isMobileFrame ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-indigo-400" />
                <span>Mode Mobile (Simulateur)</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Plein Écran Bento</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
