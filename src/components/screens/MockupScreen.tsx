import React, { useState, useEffect } from 'react';
import { UserProfile, ScreenType } from '../../types';
import { generateQrDataUrl } from '../../utils/qrcode';
import { getPublicProfileUrl } from '../../utils/router';
import {
  Download,
  Share2,
  Sparkles,
  RefreshCw,
  Eye,
  Check,
  Instagram,
  Phone,
  ArrowRight,
  Printer,
  Smartphone,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface MockupScreenProps {
  profile: UserProfile;
  onNavigate: (screen: ScreenType) => void;
  onSelectProfile: (profileKey: 'alex' | 'john') => void;
  currentProfileKey: 'alex' | 'john';
}

export const MockupScreen: React.FC<MockupScreenProps> = ({
  profile,
  onNavigate,
  onSelectProfile,
  currentProfileKey,
}) => {
  const [qrUrl, setQrUrl] = useState<string>('');
  const [cardTilt, setCardTilt] = useState({ x: 12, y: -18 });
  const [copied, setCopied] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#0052cc');

  useEffect(() => {
    // Generate QR code pointing to public profile
    const profileUrl = getPublicProfileUrl(profile.slug || (currentProfileKey === 'alex' ? 'alex-rivers' : 'john-doe'));
    generateQrDataUrl(profileUrl, {
      color: { dark: selectedColor, light: '#ffffff' },
      width: 240,
    }).then(setQrUrl);
  }, [profile, selectedColor]);

  const handleCopyLink = () => {
    const profileUrl = getPublicProfileUrl(profile.slug || (currentProfileKey === 'alex' ? 'alex-rivers' : 'john-doe'));
    navigator.clipboard.writeText(profileUrl);
    setCopied(true);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="py-6 px-4 max-w-6xl mx-auto flex flex-col items-center text-slate-100">
      {/* Top Banner / Switcher Bento Card */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 bg-[#111111] p-5 rounded-[2rem] border border-slate-800 shadow-xl">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full mb-1">
            <Sparkles className="w-3.5 h-3.5" /> Rendu Photoréaliste 3D Bento
          </span>
          <h2 className="text-xl font-bold text-white tracking-tight">Carte Physique & Smartphone Connecté</h2>
          <p className="text-sm text-slate-400">
            Aperçu en situation réelle : carte physique haute densité imprimable + interface mobile instantanée.
          </p>
        </div>

        {/* Profile Switcher & Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="bg-[#18181b] p-1.5 rounded-2xl flex items-center gap-1 border border-slate-800">
            <button
              onClick={() => onSelectProfile('john')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                currentProfileKey === 'john' ? 'bg-indigo-600 shadow-md shadow-indigo-600/30 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              John Doe (Image 1)
            </button>
            <button
              onClick={() => onSelectProfile('alex')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                currentProfileKey === 'alex' ? 'bg-indigo-600 shadow-md shadow-indigo-600/30 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Alex Rivers (Image 5/6)
            </button>
          </div>

          <button
            onClick={() => onNavigate('public_profile')}
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-medium flex items-center gap-1.5 hover:bg-indigo-500 transition-colors shadow-md shadow-indigo-600/30 border border-indigo-500"
          >
            <Eye className="w-4 h-4" />
            <span>Tester le profil live</span>
          </button>
        </div>
      </div>

      {/* 3D Scene Bento Studio Container */}
      <div className="w-full min-h-[560px] bg-gradient-to-b from-[#0e0e11] via-[#09090b] to-[#050505] rounded-[2.5rem] p-6 sm:p-12 relative overflow-hidden border border-slate-800 shadow-2xl flex items-center justify-center">
        {/* Ambient Studio Lighting background effects */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Main Composition replicating Image 1 */}
        <div className="relative w-full max-w-3xl flex flex-col md:flex-row items-center justify-center gap-10 md:gap-14 z-10 py-6">
          {/* 1. PHYSICAL BUSINESS CARD (Left / Stacked) */}
          <div
            className="group relative transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(1000px) rotateX(${cardTilt.x}deg) rotateY(${cardTilt.y}deg) rotateZ(-12deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Card stack drop shadow depth */}
            <div className="absolute inset-0 bg-indigo-950/40 translate-x-3 translate-y-4 rounded-2xl blur-xl" />
            <div className="absolute inset-0 bg-black/80 translate-x-1.5 translate-y-2 rounded-2xl border border-slate-800" />
            <div className="absolute inset-0 bg-[#161616] translate-x-1 translate-y-1 rounded-2xl border border-slate-800" />

            {/* The Main Physical Business Card */}
            <div className="relative w-[280px] sm:w-[320px] aspect-[1.75/1] bg-white rounded-2xl shadow-2xl p-4 sm:p-5 flex flex-col justify-between overflow-hidden border border-slate-200">
              {/* Colored Top / Side Branding Ribbon */}
              <div
                className="absolute top-0 right-0 h-full w-24 sm:w-28 text-white p-3 flex flex-col justify-between"
                style={{ backgroundColor: selectedColor }}
              >
                <div className="rotate-90 origin-top-left translate-x-6 translate-y-2 text-[10px] sm:text-[11px] font-bold tracking-wider uppercase whitespace-nowrap text-white/95">
                  {profile.firstName} {profile.lastName} | {profile.role}
                </div>
              </div>

              {/* Card Content (White Side) */}
              <div className="w-2/3 pr-2 flex flex-col justify-between h-full">
                {/* Real Dynamic Scannable QR Code */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white p-1 rounded-xl border border-gray-200 shadow-xs flex items-center justify-center">
                  {qrUrl ? (
                    <img src={qrUrl} alt="QR Code" className="w-full h-full object-contain" />
                  ) : (
                    <div className="w-full h-full bg-gray-100 animate-pulse rounded-lg" />
                  )}
                </div>

                {/* Contact info list */}
                <div className="space-y-0.5 text-[9px] sm:text-[10px] text-gray-800 font-mono">
                  <p className="font-semibold text-gray-900">
                    T: <span className="font-normal text-gray-600">{profile.phone}</span>
                  </p>
                  <p className="font-semibold text-gray-900 truncate">
                    E: <span className="font-normal text-gray-600 truncate">{profile.email}</span>
                  </p>
                  <p className="font-semibold text-gray-900 truncate">
                    W: <span className="font-normal text-gray-600 truncate">{profile.website}</span>
                  </p>
                </div>
              </div>

              {/* Accent corner marker */}
              <div
                className="absolute bottom-0 left-0 w-8 h-2 rounded-tr-md"
                style={{ backgroundColor: selectedColor }}
              />
            </div>

            <div className="text-center mt-3">
              <span className="text-[11px] font-medium text-slate-400 bg-slate-900/90 px-3 py-1 rounded-full backdrop-blur-md border border-slate-800">
                Carte Physique NFC & QR (Scan réel)
              </span>
            </div>
          </div>

          {/* 2. SMARTPHONE DEVICE (Right / Showing Mobile Profile) */}
          <div className="relative group transition-transform duration-300">
            {/* Phone Shadow */}
            <div className="absolute inset-0 bg-indigo-950/40 translate-x-4 translate-y-6 rounded-[48px] blur-2xl" />

            {/* Realistic iPhone Bezel */}
            <div className="relative w-[280px] sm:w-[300px] h-[560px] bg-[#0c0c0e] rounded-[44px] p-3 shadow-2xl border-4 border-slate-800 ring-1 ring-slate-700">
              {/* Top Notch / Dynamic Island */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-30 flex items-center justify-end px-2 border border-slate-800">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-900/60 border border-slate-700/50" />
              </div>

              {/* Inner Screen Display */}
              <div className="w-full h-full bg-[#111111] rounded-[34px] overflow-y-auto overflow-x-hidden scrollbar-none flex flex-col relative text-slate-100 border border-slate-800/80">
                {/* Header Banner */}
                <div
                  className="w-full h-32 pt-8 px-4 flex flex-col items-center justify-end relative"
                  style={{ backgroundColor: selectedColor }}
                >
                  {/* Circular Avatar */}
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border-4 border-[#111111] shadow-xl overflow-hidden bg-slate-800">
                    <img
                      src={profile.avatarUrl}
                      alt={profile.firstName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Profile Identity Details */}
                <div className="pt-12 px-4 pb-3 text-center">
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {profile.firstName} {profile.lastName}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">{profile.role}</p>
                  {profile.company && (
                    <p className="text-[11px] text-indigo-400 font-semibold mt-0.5">{profile.company}</p>
                  )}
                </div>

                {/* Dynamic Social Links List */}
                <div className="px-4 space-y-2 pb-6 flex-1">
                  {profile.links.slice(0, 4).map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between p-2.5 bg-[#18181b] hover:bg-slate-800/80 border border-slate-800 hover:border-indigo-500/50 rounded-2xl transition-all group/item text-left"
                    >
                      <div className="flex items-center space-x-2.5">
                        <div
                          className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold shadow-xs"
                          style={{ backgroundColor: link.color || selectedColor }}
                        >
                          {link.type === 'instagram' && <Instagram className="w-4 h-4" />}
                          {link.type === 'whatsapp' && <Phone className="w-4 h-4" />}
                          {link.type === 'tiktok' && <span className="text-xs font-black">Tk</span>}
                          {link.type === 'snapchat' && <span className="text-xs font-black">Snap</span>}
                          {link.type === 'linkedin' && <span className="text-xs font-bold">in</span>}
                          {link.type === 'twitter' && <span className="text-xs font-bold">𝕏</span>}
                          {link.type === 'website' && <span className="text-xs font-bold">🌐</span>}
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold text-white leading-tight">{link.label}</p>
                          <p className="text-[10px] text-slate-400 font-mono truncate max-w-[130px]">{link.value}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover/item:text-indigo-400 group-hover/item:translate-x-0.5 transition-all" />
                    </a>
                  ))}

                  {/* Save Contact Quick Button */}
                  <button
                    onClick={() => onNavigate('public_profile')}
                    className="w-full mt-3 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/30 transition-colors border border-indigo-500"
                  >
                    <span>Ouvrir Profil Complet</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="text-center mt-3">
              <span className="text-[11px] font-medium text-slate-400 bg-slate-900/90 px-3 py-1 rounded-full backdrop-blur-md border border-slate-800">
                Interface Mobile Instantanée
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Control Bar & Actions Bento Block */}
      <div className="w-full mt-6 bg-[#111111] p-5 rounded-[2rem] border border-slate-800 shadow-xl flex flex-wrap items-center justify-between gap-4">
        {/* Color Palette Switcher */}
        <div className="flex items-center space-x-3">
          <span className="text-xs font-semibold text-slate-300">Couleur Signature :</span>
          <div className="flex items-center space-x-2">
            {[
              { label: 'Indigo Électrique', color: '#4f46e5' },
              { label: 'Bleu VORTEX', color: '#0284c7' },
              { label: 'Vert Émeraude', color: '#059669' },
              { label: 'Noir Onyx', color: '#18181b' },
              { label: 'Violet Royal', color: '#7c3aed' },
            ].map((c) => (
              <button
                key={c.color}
                title={c.label}
                onClick={() => setSelectedColor(c.color)}
                className={`w-6 h-6 rounded-full border-2 transition-transform ${
                  selectedColor === c.color ? 'scale-125 border-white shadow-md' : 'border-slate-800 hover:scale-110'
                }`}
                style={{ backgroundColor: c.color }}
              />
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleCopyLink}
            className="px-3.5 py-2 rounded-xl border border-slate-800 bg-[#18181b] text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-1.5 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5 text-indigo-400" />}
            <span>{copied ? 'Lien Copié !' : 'Partager Lien Direct'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-3.5 py-2 rounded-xl border border-slate-800 bg-[#18181b] text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-1.5 transition-colors"
          >
            <Printer className="w-3.5 h-3.5 text-indigo-400" />
            <span>Imprimer la Carte</span>
          </button>

          <button
            onClick={() => onNavigate('landing')}
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-500 flex items-center gap-1.5 shadow-md shadow-indigo-600/30 transition-colors border border-indigo-500"
          >
            <span>Voir la Page de Présentation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
