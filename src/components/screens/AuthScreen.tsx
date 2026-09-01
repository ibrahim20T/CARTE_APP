import React, { useState } from 'react';
import { User, ScreenType } from '../../types';
import { QrCode, Lock, Mail, User as UserIcon, ArrowRight, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';

interface AuthScreenProps {
  onLogin: (user: User) => void;
  onRegister: (name: string, email: string, password: string) => void;
  onNavigate: (screen: ScreenType) => void;
  users: User[];
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onLogin,
  onRegister,
  onNavigate,
  users,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (mode === 'login') {
      const found = users.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase()
      );

      if (!found) {
        setError("Aucun compte trouvé avec cet email. Essayez l'inscription ou un compte démo ci-dessous.");
        return;
      }

      if (found.password && found.password !== password) {
        setError('Mot de passe incorrect. (Pour les comptes de démo, utilisez "password123")');
        return;
      }

      setSuccessMsg('Connexion réussie ! Redirection...');
      setTimeout(() => {
        onLogin(found);
      }, 400);
    } else {
      if (!name.trim()) {
        setError('Veuillez renseigner votre nom ou nom de marque.');
        return;
      }
      if (!email.trim() || !email.includes('@')) {
        setError('Veuillez entrer une adresse email valide.');
        return;
      }
      if (password.length < 4) {
        setError('Le mot de passe doit comporter au moins 4 caractères.');
        return;
      }

      const existing = users.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (existing) {
        setError('Un compte existe déjà avec cette adresse email. Veuillez vous connecter.');
        return;
      }

      setSuccessMsg('Compte et carte créés avec succès ! Redirection...');
      setTimeout(() => {
        onRegister(name.trim(), email.trim(), password);
      }, 500);
    }
  };

  const handleQuickDemoLogin = (demoEmail: string) => {
    const found = users.find((u) => u.email.toLowerCase() === demoEmail.toLowerCase());
    if (found) {
      setEmail(found.email);
      setPassword(found.password || 'password123');
      onLogin(found);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 shadow-xl shadow-indigo-600/30 text-white mb-2 border border-indigo-400/30">
            <QrCode className="w-8 h-8" />
          </div>
          <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400">
            Plateforme SaaS Cartes & QR Code
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {mode === 'login' ? 'Connexion à votre espace' : 'Créer votre carte QR'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            {mode === 'login'
              ? 'Accédez à votre dashboard pour gérer vos liens et votre QR code'
              : 'Générez votre page publique personnalisée et votre QR code instantanément'}
          </p>
        </div>

        {/* Auth Card Container */}
        <div className="bg-[#111111] rounded-[2rem] p-6 sm:p-7 border border-slate-800 shadow-2xl space-y-5">
          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-2 p-1 bg-[#18181b] rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
                setSuccessMsg(null);
              }}
              className={`py-2.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                mode === 'login'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Connexion</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
                setSuccessMsg(null);
              }}
              className={`py-2.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                mode === 'register'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Inscription</span>
            </button>
          </div>

          {/* Feedback messages */}
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-start gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {mode === 'register' && (
              <div className="space-y-1.5">
                <label className="block font-semibold text-slate-300">
                  Nom affiché sur votre carte
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="ex: Sarah Connor ou Studio Mirage"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl placeholder:text-slate-600 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-xs"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block font-semibold text-slate-300">Adresse Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  placeholder="nom@exemple.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl placeholder:text-slate-600 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-xs"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="block font-semibold text-slate-300">Mot de passe</label>
                {mode === 'login' && (
                  <span className="text-[11px] text-slate-500">Démo: password123</span>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl placeholder:text-slate-600 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-xs"
                />
              </div>
            </div>

            <button
              type="submit"
              id="auth-submit-btn"
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 border border-indigo-500 mt-2"
            >
              <span>{mode === 'login' ? 'Se connecter au Dashboard' : 'Créer mon compte & ma Carte'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Accounts */}
          <div className="pt-3 border-t border-slate-800/80 space-y-2">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider text-center">
              Comptes de démonstration (1-clic)
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('admin@vortexqr.com')}
                className="p-2.5 bg-indigo-950/40 hover:bg-indigo-900/60 border border-indigo-500/40 hover:border-indigo-400 rounded-xl text-left transition-all group"
              >
                <div className="flex items-center justify-between">
                  <p className="font-bold text-indigo-300 text-xs group-hover:text-white">Admin</p>
                  <span className="text-[9px] bg-indigo-500/30 text-indigo-200 px-1 py-0.2 rounded font-mono">👑</span>
                </div>
                <p className="text-[10px] text-indigo-400/80 font-mono truncate">admin@vortex</p>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemoLogin('alex@techsolutions.com')}
                className="p-2.5 bg-[#18181b] hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/50 rounded-xl text-left transition-all group"
              >
                <p className="font-bold text-white text-xs group-hover:text-indigo-300">Alex (Pro)</p>
                <p className="text-[10px] text-slate-400 font-mono truncate">/u/alex-rivers</p>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemoLogin('john@designstudio.io')}
                className="p-2.5 bg-[#18181b] hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/50 rounded-xl text-left transition-all group"
              >
                <p className="font-bold text-white text-xs group-hover:text-indigo-300">John (Starter)</p>
                <p className="text-[10px] text-slate-400 font-mono truncate">/u/john-doe</p>
              </button>
            </div>
          </div>
        </div>

        {/* Public profile quick link */}
        <div className="text-center">
          <button
            onClick={() => onNavigate('public_profile')}
            className="text-xs text-slate-400 hover:text-indigo-400 transition-colors inline-flex items-center gap-1.5"
          >
            <span>Voir un profil public sans connexion (/u/alex-rivers)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
