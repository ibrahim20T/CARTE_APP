import React, { useState } from 'react';
import { UserProfile, ScreenType } from '../../types';
import { downloadVCard } from '../../utils/vcard';
import {
  UserPlus,
  ArrowRight,
  ChevronRight,
  Instagram,
  Phone,
  Linkedin,
  Twitter,
  Globe,
  Share2,
  Check,
  Sparkles,
  QrCode,
  ArrowLeft,
  Building,
  Mail,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PublicProfileScreenProps {
  profile: UserProfile;
  onNavigate: (screen: ScreenType) => void;
  onSelectProfile?: (profileKey: 'alex' | 'john') => void;
  currentProfileKey?: 'alex' | 'john';
}

export const PublicProfileScreen: React.FC<PublicProfileScreenProps> = ({
  profile,
  onNavigate,
  onSelectProfile,
  currentProfileKey,
}) => {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleSaveContact = () => {
    downloadVCard(profile);
    setDownloaded(true);
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.8 },
      colors: ['#0052cc', '#003d9b', '#22c55e', '#ffffff'],
    });
    setTimeout(() => setDownloaded(false), 3000);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper icon renderer matching Bento Grid style
  const getIconForLink = (link: { type: string; label: string }) => {
    switch (link.type) {
      case 'instagram':
        return <Instagram className="w-5 h-5 text-indigo-400" />;
      case 'tiktok':
        return (
          <div className="w-5 h-5 rounded bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-[10px]">
            Tk
          </div>
        );
      case 'snapchat':
        return (
          <div className="w-5 h-5 rounded bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-[10px]">
            💬
          </div>
        );
      case 'whatsapp':
      case 'phone':
        return <Phone className="w-5 h-5 text-emerald-400" />;
      case 'linkedin':
        return <Linkedin className="w-5 h-5 text-sky-400" />;
      case 'twitter':
        return <Twitter className="w-5 h-5 text-indigo-400" />;
      case 'website':
        return <Globe className="w-5 h-5 text-slate-300" />;
      default:
        return <Globe className="w-5 h-5 text-indigo-400" />;
    }
  };

  // Filter active links
  const activeLinks = profile.links.filter((l) => l.active);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 py-6 px-4 flex flex-col items-center justify-center">
      {/* Top Floating Helper Bar */}
      <div className="w-full max-w-sm mb-4 flex items-center justify-between">
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-[#111111] px-3.5 py-2 rounded-xl border border-slate-800 shadow-md transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-indigo-400" />
          <span>Dashboard</span>
        </button>

        <div className="flex items-center gap-2">
          {onSelectProfile && (
            <button
              onClick={() => onSelectProfile(currentProfileKey === 'alex' ? 'john' : 'alex')}
              className="text-xs font-semibold text-indigo-300 bg-indigo-500/10 px-3 py-2 rounded-xl border border-indigo-500/20 hover:bg-indigo-500/20 transition-colors"
            >
              {currentProfileKey === 'alex' ? '👤 John Doe' : '👤 Alex Rivers'}
            </button>
          )}

          <button
            onClick={handleShare}
            className="p-2 text-slate-300 hover:text-white bg-[#111111] rounded-xl border border-slate-800 shadow-md transition-colors"
            title="Copier le lien public"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Profile Bento Card */}
      <div className="w-full max-w-sm bg-[#111111] rounded-[2.5rem] p-6 sm:p-8 shadow-2xl border border-slate-800 flex flex-col items-center space-y-6 relative overflow-hidden animate-in fade-in duration-300">
        {/* Subtle background glow */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-48 bg-indigo-600/15 rounded-full blur-2xl pointer-events-none" />

        {/* Circular Avatar with soft border & shadow */}
        <div className="relative">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-[#161618] shadow-2xl ring-2 ring-indigo-500/40 bg-slate-800">
            <img
              src={profile.avatarUrl}
              alt={profile.firstName}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-[#111111]" title="En ligne" />
        </div>

        {/* Profile Name & Title */}
        <div className="text-center space-y-1 w-full">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {profile.firstName} {profile.lastName}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 font-medium leading-tight">
            {profile.role}
          </p>
          {profile.company && (
            <p className="text-xs text-indigo-400 font-semibold mt-0.5">{profile.company}</p>
          )}
          {profile.bio && (
            <p className="text-[11px] text-slate-400 pt-1 max-w-xs mx-auto leading-relaxed">
              {profile.bio}
            </p>
          )}
        </div>

        {/* Dynamic Links List (Bento items) */}
        <div className="w-full space-y-2.5">
          {activeLinks.length > 0 ? (
            activeLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                id={`public-link-${link.id}`}
                className="w-full flex items-center justify-between p-3.5 bg-[#18181b] hover:bg-slate-800/90 border border-slate-800 hover:border-indigo-500/50 rounded-2xl transition-all shadow-xs group cursor-pointer"
              >
                <div className="flex items-center space-x-3 min-w-0 pr-2">
                  <div className="w-9 h-9 rounded-xl bg-[#222226] flex items-center justify-center shrink-0 group-hover:bg-indigo-500/20 border border-slate-800 transition-colors">
                    {getIconForLink(link)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{link.value}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{link.label}</p>
                  </div>
                </div>

                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all shrink-0" />
              </a>
            ))
          ) : (
            <p className="text-center text-xs text-slate-500 py-4">Aucun lien activé pour le moment.</p>
          )}

          {/* Quick Direct Actions: Email & Call */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href={`mailto:${profile.email}`}
              className="p-2.5 bg-[#18181b] hover:bg-slate-800 border border-slate-800 rounded-xl text-center text-xs font-semibold text-slate-300 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-400" />
              <span className="truncate">Email</span>
            </a>
            <a
              href={`tel:${profile.phone}`}
              className="p-2.5 bg-[#18181b] hover:bg-slate-800 border border-slate-800 rounded-xl text-center text-xs font-semibold text-slate-300 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>Appeler</span>
            </a>
          </div>
        </div>

        {/* PRIMARY CTA: SAVE CONTACT (vCard download) */}
        <div className="w-full pt-2">
          <button
            onClick={handleSaveContact}
            id="save-contact-vcard-btn"
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm rounded-2xl shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all active:scale-[0.98] flex items-center justify-center gap-2 border border-indigo-500"
          >
            <UserPlus className="w-4 h-4" />
            <span>{downloaded ? 'Contact Enregistré (.vcf) !' : 'Enregistrer le Contact'}</span>
          </button>
        </div>

        {/* Footer Brand watermark */}
        <div className="pt-2 text-center">
          <span className="text-[10px] text-slate-500 flex items-center justify-center gap-1">
            <QrCode className="w-3 h-3 text-indigo-400" /> Propulsé par Nexus Connect Bento
          </span>
        </div>
      </div>
    </div>
  );
};
