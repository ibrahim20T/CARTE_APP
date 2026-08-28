import React from 'react';
import { ScreenType } from '../types';
import {
  Home,
  CreditCard,
  BarChart3,
  Settings,
  Users,
  QrCode,
  Tag,
  User,
} from 'lucide-react';

interface BottomNavProps {
  currentScreen: ScreenType;
  onSelectScreen: (screen: ScreenType) => void;
  variant?: 'qrlink' | 'cardflow' | 'connectqr' | 'admin' | 'auth';
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentScreen,
  onSelectScreen,
  variant = 'connectqr',
}) => {
  if (variant === 'cardflow') {
    return (
      <nav className="bg-[#0d0d0d] border-t border-slate-800/80 px-6 py-2.5 flex items-center justify-between text-xs text-slate-400 max-w-md mx-auto w-full">
        <button
          onClick={() => onSelectScreen('dashboard')}
          className="flex flex-col items-center gap-1 hover:text-indigo-400 transition-colors"
        >
          <CreditCard className="w-5 h-5" />
          <span className="text-[11px]">Cards</span>
        </button>

        <button
          onClick={() => onSelectScreen('admin')}
          className="flex flex-col items-center gap-1 hover:text-indigo-400 transition-colors"
        >
          <Users className="w-5 h-5" />
          <span className="text-[11px]">Network</span>
        </button>

        <button
          onClick={() => onSelectScreen('pricing')}
          className="flex flex-col items-center gap-1 text-white bg-indigo-600 px-4 py-1.5 rounded-full shadow-md shadow-indigo-600/30"
        >
          <Tag className="w-4 h-4" />
          <span className="text-[11px] font-medium">Pricing</span>
        </button>

        <button
          onClick={() => onSelectScreen('public_profile')}
          className="flex flex-col items-center gap-1 hover:text-indigo-400 transition-colors"
        >
          <User className="w-5 h-5" />
          <span className="text-[11px]">Profile</span>
        </button>
      </nav>
    );
  }

  if (variant === 'auth') {
    return (
      <nav className="bg-[#0d0d0d] border-t border-slate-800/80 px-6 py-2.5 flex items-center justify-between text-xs text-slate-500 max-w-md mx-auto w-full">
        <button
          onClick={() => onSelectScreen('dashboard')}
          className="flex flex-col items-center gap-1 hover:text-slate-200"
        >
          <CreditCard className="w-5 h-5 stroke-[1.5]" />
          <span className="text-[11px]">Cards</span>
        </button>

        <button
          onClick={() => onSelectScreen('scanner')}
          className="flex flex-col items-center gap-1 hover:text-slate-200"
        >
          <QrCode className="w-5 h-5 stroke-[1.5]" />
          <span className="text-[11px]">Scanner</span>
        </button>

        <button
          onClick={() => onSelectScreen('admin')}
          className="flex flex-col items-center gap-1 hover:text-slate-200"
        >
          <Users className="w-5 h-5 stroke-[1.5]" />
          <span className="text-[11px]">Contacts</span>
        </button>

        <button
          onClick={() => onSelectScreen('pricing')}
          className="flex flex-col items-center gap-1 hover:text-slate-200"
        >
          <Settings className="w-5 h-5 stroke-[1.5]" />
          <span className="text-[11px]">Settings</span>
        </button>
      </nav>
    );
  }

  if (variant === 'qrlink') {
    return (
      <nav className="bg-[#0d0d0d] border-t border-slate-800/80 px-6 py-2.5 flex items-center justify-between text-xs text-slate-400 max-w-md mx-auto w-full">
        <button
          onClick={() => onSelectScreen('landing')}
          className={`flex flex-col items-center gap-0.5 ${
            currentScreen === 'landing' ? 'text-white bg-indigo-600 px-3 py-1 rounded-xl shadow-xs' : 'hover:text-indigo-400'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-medium">Home</span>
        </button>

        <button
          onClick={() => onSelectScreen('dashboard')}
          className="flex flex-col items-center gap-0.5 hover:text-indigo-400"
        >
          <CreditCard className="w-5 h-5" />
          <span className="text-[10px]">Cards</span>
        </button>

        <button
          onClick={() => onSelectScreen('admin')}
          className="flex flex-col items-center gap-0.5 hover:text-indigo-400"
        >
          <BarChart3 className="w-5 h-5" />
          <span className="text-[10px]">Analytics</span>
        </button>

        <button
          onClick={() => onSelectScreen('pricing')}
          className="flex flex-col items-center gap-0.5 hover:text-indigo-400"
        >
          <Settings className="w-5 h-5" />
          <span className="text-[10px]">Settings</span>
        </button>
      </nav>
    );
  }

  // Default ConnectQR Dashboard bar
  return (
    <nav className="bg-[#0d0d0d] border-t border-slate-800/80 px-6 py-2.5 flex items-center justify-between text-xs text-slate-400 max-w-md mx-auto w-full">
      <button
        onClick={() => onSelectScreen('dashboard')}
        className={`flex flex-col items-center gap-0.5 ${
          currentScreen === 'dashboard' ? 'text-indigo-400 font-semibold' : 'hover:text-indigo-400'
        }`}
      >
        <div className={currentScreen === 'dashboard' ? 'bg-indigo-600 text-white p-1.5 rounded-xl shadow-md shadow-indigo-600/30' : 'p-1'}>
          <Home className="w-5 h-5" />
        </div>
        <span className="text-[10px]">Home</span>
      </button>

      <button
        onClick={() => onSelectScreen('mockup')}
        className={`flex flex-col items-center gap-0.5 ${
          currentScreen === 'mockup' ? 'text-indigo-400 font-semibold' : 'hover:text-indigo-400'
        }`}
      >
        <CreditCard className="w-5 h-5" />
        <span className="text-[10px]">Cards</span>
      </button>

      <button
        onClick={() => onSelectScreen('admin')}
        className={`flex flex-col items-center gap-0.5 ${
          currentScreen === 'admin' ? 'text-indigo-400 font-semibold' : 'hover:text-indigo-400'
        }`}
      >
        <BarChart3 className="w-5 h-5" />
        <span className="text-[10px]">Stats</span>
      </button>

      <button
        onClick={() => onSelectScreen('public_profile')}
        className={`flex flex-col items-center gap-0.5 ${
          currentScreen === 'public_profile' ? 'text-indigo-400 font-semibold' : 'hover:text-indigo-400'
        }`}
      >
        <User className="w-5 h-5" />
        <span className="text-[10px]">Profile</span>
      </button>
    </nav>
  );
};
