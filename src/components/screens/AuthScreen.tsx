import React, { useState } from 'react';
import { ScreenType } from '../../types';
import { BottomNav } from '../BottomNav';
import { QrCode, Lock, Mail, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AuthScreenProps {
  onNavigate: (screen: ScreenType) => void;
  onLoginSuccess: (email: string) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onNavigate, onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('alex.rivers@tech.com');
  const [password, setPassword] = useState('••••••••');
  const [fullName, setFullName] = useState('Alex Rivers');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      confetti({ particleCount: 50, spread: 60 });
      onLoginSuccess(email);
      onNavigate('dashboard');
    }, 600);
  };

  const handleFillDemo = (type: 'alex' | 'john') => {
    if (type === 'alex') {
      setEmail('alex.rivers@tech.com');
      setFullName('Alex Rivers');
      setPassword('password123');
    } else {
      setEmail('john.doe@email.com');
      setFullName('John Doe');
      setPassword('password123');
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 flex flex-col justify-between">
      {/* Top Header */}
      <header className="bg-[#0a0a0a]/90 backdrop-blur-md px-5 py-4 border-b border-slate-800/80 flex items-center sticky top-0 z-20">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-600/30">
            <QrCode className="w-4 h-4" />
          </div>
          <span className="font-bold text-white text-xl tracking-tight">QRLink</span>
        </div>
      </header>

      {/* Auth Card Container */}
      <main className="max-w-md mx-auto w-full px-4 py-8 flex-1 flex flex-col justify-center">
        <div className="bg-[#111111] rounded-[2rem] p-7 sm:p-8 border border-slate-800 shadow-2xl space-y-6">
          {/* Title & Subtitle */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400">
              <Sparkles className="w-3.5 h-3.5" /> Authentification Sécurisée
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {isRegister ? 'Créer un compte' : 'Bon retour'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xs mx-auto">
              {isRegister
                ? 'Inscrivez-vous pour créer et gérer vos cartes de visite connectées.'
                : 'Connectez-vous pour piloter votre profil et vos statistiques en direct.'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Nom complet</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Rivers"
                    className="w-full h-12 px-3.5 bg-[#18181b] border border-slate-800 rounded-xl text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Adresse Email</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-12 px-3.5 bg-[#18181b] border border-slate-800 rounded-xl text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-semibold text-slate-300">Mot de passe</label>
                {!isRegister && (
                  <button
                    type="button"
                    onClick={() => alert('Lien de réinitialisation envoyé à votre adresse.')}
                    className="text-[11px] text-indigo-400 hover:text-indigo-300 hover:underline"
                  >
                    Mot de passe oublié ?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-12 px-3.5 bg-[#18181b] border border-slate-800 rounded-xl text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all tracking-wider"
                />
              </div>
            </div>

            {/* Primary Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              id="auth-submit-btn"
              className="w-full h-12 mt-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.99] flex items-center justify-center gap-2 border border-indigo-500"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{isRegister ? 'Créer mon compte' : 'Se connecter'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Toggle Register / Login Link */}
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              id="toggle-auth-mode-btn"
              className="text-xs font-medium text-indigo-400 hover:text-indigo-300 hover:underline"
            >
              {isRegister ? 'Vous avez déjà un compte ? Se connecter' : 'Nouveau ? Créer un compte'}
            </button>
          </div>

          {/* Fast Demo Accounts */}
          <div className="pt-3 border-t border-slate-800/80 text-center">
            <p className="text-[11px] text-slate-500 mb-2">Comptes démo pré-remplis en 1 clic :</p>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handleFillDemo('alex')}
                className="px-2.5 py-1.5 bg-[#18181b] hover:bg-slate-800 border border-slate-800 text-slate-300 text-[11px] rounded-xl font-medium transition-colors"
              >
                👤 Alex Rivers (Tech Solutions)
              </button>
              <button
                type="button"
                onClick={() => handleFillDemo('john')}
                className="px-2.5 py-1.5 bg-[#18181b] hover:bg-slate-800 border border-slate-800 text-slate-300 text-[11px] rounded-xl font-medium transition-colors"
              >
                👤 John Doe (Design)
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Auth Bottom Navigation */}
      <div className="sticky bottom-0 z-30 bg-[#0d0d0d] border-t border-slate-800">
        <BottomNav currentScreen="auth" onSelectScreen={onNavigate} variant="auth" />
      </div>
    </div>
  );
};
