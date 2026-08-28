import React, { useState } from 'react';
import { UserProfile, SocialLink, ScreenType } from '../../types';
import { BottomNav } from '../BottomNav';
import {
  Menu,
  Edit2,
  Share2,
  Plus,
  TrendingUp,
  Linkedin,
  Twitter,
  Globe,
  Phone,
  Instagram,
  Sparkles,
  Check,
  QrCode,
  Layers,
  CheckCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface DashboardScreenProps {
  profile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  onNavigate: (screen: ScreenType) => void;
  onOpenEditor: () => void;
  onOpenShare: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  profile,
  onUpdateProfile,
  onNavigate,
  onOpenEditor,
  onOpenShare,
}) => {
  const [links, setLinks] = useState<SocialLink[]>(profile.links);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [showAddLink, setShowAddLink] = useState(false);
  const [newLinkLabel, setNewLinkLabel] = useState('');
  const [newLinkValue, setNewLinkValue] = useState('');
  const [newLinkType, setNewLinkType] = useState<SocialLink['type']>('instagram');

  const handleToggleLink = (id: string) => {
    const updated = links.map((l) => (l.id === id ? { ...l, active: !l.active } : l));
    setLinks(updated);
    onUpdateProfile({ ...profile, links: updated });
  };

  const handleSaveAll = () => {
    onUpdateProfile({ ...profile, links });
    setSavedFeedback(true);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.85 } });
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  const handleAddLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLinkLabel || !newLinkValue) return;

    const newLink: SocialLink = {
      id: `custom-${Date.now()}`,
      type: newLinkType,
      label: newLinkLabel,
      value: newLinkValue,
      url: newLinkValue.startsWith('http') ? newLinkValue : `https://${newLinkValue}`,
      active: true,
      color: '#0052cc',
    };

    const updated = [...links, newLink];
    setLinks(updated);
    onUpdateProfile({ ...profile, links: updated });
    setShowAddLink(false);
    setNewLinkLabel('');
    setNewLinkValue('');
    confetti({ particleCount: 30, spread: 50 });
  };

  // Helper for Link icon
  const getLinkIcon = (type: SocialLink['type']) => {
    switch (type) {
      case 'linkedin':
        return <Linkedin className="w-5 h-5" />;
      case 'twitter':
        return <Twitter className="w-5 h-5" />;
      case 'website':
        return <Globe className="w-5 h-5" />;
      case 'whatsapp':
        return <Phone className="w-5 h-5" />;
      case 'instagram':
        return <Instagram className="w-5 h-5" />;
      default:
        return <Globe className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 flex flex-col justify-between">
      {/* Header matching Bento OS: Menu + ConnectQR + Profile Avatar */}
      <header className="bg-[#0a0a0a]/90 backdrop-blur-md px-5 py-3.5 border-b border-slate-800/80 flex items-center justify-between sticky top-0 z-20">
        <button
          onClick={() => onNavigate('admin')}
          className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors border border-slate-800/60"
          title="Menu Admin"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-xs">
            <QrCode className="w-3.5 h-3.5" />
          </div>
          <h1 className="font-bold text-white text-lg tracking-tight">ConnectQR</h1>
        </div>

        <button
          onClick={() => onNavigate('public_profile')}
          className="w-9 h-9 rounded-full overflow-hidden border-2 border-indigo-500/80 hover:ring-2 hover:ring-indigo-400 transition-all shadow-md shadow-indigo-900/20"
          title="Voir le profil public"
        >
          <img
            src={profile.avatarUrl}
            alt={profile.firstName}
            className="w-full h-full object-cover"
          />
        </button>
      </header>

      {/* Main Container */}
      <main className="max-w-md mx-auto w-full px-4 py-6 space-y-6 flex-1">
        {/* GREETING HEADER */}
        <section className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-semibold uppercase tracking-wider text-indigo-400 mb-1">
            <Sparkles className="w-3 h-3" /> Bento Profile Hub
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Bonjour, {profile.firstName}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Gérez vos cartes de visite numériques et vos liens en toute simplicité.
          </p>
        </section>

        {/* SECTION: MA CARTE (Bento Module) */}
        <section className="bg-[#111111] rounded-[2rem] p-5 border border-slate-800 shadow-xl space-y-4">
          <div className="border-b border-slate-800/80 pb-3 flex items-center justify-between">
            <h3 className="font-bold text-white text-base tracking-tight">Ma Carte</h3>
            <span className="text-[10px] font-semibold text-indigo-300 bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-0.5 rounded-full">
              Profil Actif
            </span>
          </div>

          {/* DIGITAL CARD CONTAINER (Digital Indigo/Blue Bento Card) */}
          <div
            className="w-full rounded-[1.5rem] p-5 text-white shadow-2xl relative overflow-hidden transition-transform duration-300 border border-white/10"
            style={{
              background: `linear-gradient(135deg, ${profile.themeColor || '#4f46e5'} 0%, #312e81 100%)`,
            }}
          >
            {/* Background geometric flare */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/15 rounded-full blur-2xl pointer-events-none" />

            {/* Profile Avatar & Info inside card */}
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/90 shadow-md bg-slate-900 shrink-0">
                <img
                  src={profile.avatarUrl}
                  alt={profile.firstName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-lg text-white leading-tight truncate">
                  {profile.firstName} {profile.lastName}
                </h4>
                <p className="text-xs text-indigo-200 font-medium truncate">{profile.role}</p>
                <p className="text-[11px] text-indigo-300/80 truncate">{profile.company}</p>
              </div>
            </div>

            {/* Dark/White Contact Sub-Card Box */}
            <div className="bg-[#0a0a0a]/90 backdrop-blur-md text-white rounded-2xl p-3.5 flex items-center justify-between shadow-lg border border-white/10">
              <div className="space-y-0.5 text-xs">
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">CONTACT</p>
                <p className="text-xs font-semibold text-white truncate max-w-[170px]">{profile.email}</p>
                <p className="text-xs text-slate-400 font-mono">{profile.phone}</p>
              </div>

              {/* Stylized QR mini code block */}
              <div className="w-10 h-10 bg-indigo-950/80 rounded-xl p-1.5 flex flex-col justify-between items-center border border-indigo-500/40">
                <QrCode className="w-full h-full text-indigo-400" />
              </div>
            </div>
          </div>

          {/* Action Buttons: Modifier & Partager */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              onClick={onOpenEditor}
              id="dashboard-modify-card-btn"
              className="py-2.5 px-4 bg-[#1a1a1a] hover:bg-slate-800 text-slate-200 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-slate-800"
            >
              <Edit2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>Modifier</span>
            </button>

            <button
              onClick={onOpenShare}
              id="dashboard-share-card-btn"
              className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-indigo-600/30 border border-indigo-500"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Partager</span>
            </button>
          </div>
        </section>

        {/* METRIC CARD: Scans ce mois-ci (Bento Stat) */}
        <section className="bg-[#111111] rounded-[2rem] p-5 border border-slate-800 shadow-xl flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400">Scans ce mois-ci</p>
            <div className="flex items-baseline space-x-2.5 mt-1.5">
              <span className="text-3xl font-extrabold text-white tracking-tight">{profile.monthlyScans}</span>
              <span className="inline-flex items-center text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/80">
                <TrendingUp className="w-3 h-3 mr-1" /> +{profile.scansGrowth}%
              </span>
            </div>
          </div>

          {/* Mini chart circle */}
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-inner">
            <QrCode className="w-6 h-6" />
          </div>
        </section>

        {/* SECTION: MES LIENS (Bento Module) */}
        <section className="bg-[#111111] rounded-[2rem] p-5 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <h3 className="font-bold text-white text-base tracking-tight">Mes Liens</h3>
            <button
              onClick={() => setShowAddLink(true)}
              id="add-new-link-btn"
              className="w-8 h-8 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all font-bold text-base"
              title="Ajouter un lien"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add Link Form if toggled */}
          {showAddLink && (
            <form onSubmit={handleAddLinkSubmit} className="bg-[#18181b] p-4 rounded-2xl space-y-3 border border-indigo-500/40">
              <p className="text-xs font-bold text-indigo-400">Ajouter un nouveau lien dynamique</p>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={newLinkType}
                  onChange={(e) => {
                    const t = e.target.value as SocialLink['type'];
                    setNewLinkType(t);
                    if (!newLinkLabel) setNewLinkLabel(t.charAt(0).toUpperCase() + t.slice(1));
                  }}
                  className="p-2.5 border border-slate-700 rounded-xl text-xs bg-[#111111] text-slate-200 outline-none focus:border-indigo-500"
                >
                  <option value="instagram">Instagram</option>
                  <option value="tiktok">TikTok</option>
                  <option value="snapchat">Snapchat</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="twitter">Twitter / X</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="website">Site Web</option>
                </select>
                <input
                  type="text"
                  placeholder="Libellé (ex: Instagram)"
                  value={newLinkLabel}
                  onChange={(e) => setNewLinkLabel(e.target.value)}
                  className="p-2.5 border border-slate-700 rounded-xl text-xs bg-[#111111] text-slate-200 placeholder:text-slate-500 outline-none focus:border-indigo-500"
                  required
                />
              </div>
              <input
                type="text"
                placeholder="Valeur / URL (ex: @alex_rivers)"
                value={newLinkValue}
                onChange={(e) => setNewLinkValue(e.target.value)}
                className="w-full p-2.5 border border-slate-700 rounded-xl text-xs bg-[#111111] text-slate-200 placeholder:text-slate-500 outline-none focus:border-indigo-500"
                required
              />
              <div className="flex justify-end space-x-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddLink(false)}
                  className="px-3 py-1.5 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-indigo-600 text-white text-xs font-semibold rounded-xl hover:bg-indigo-500 shadow-sm"
                >
                  Ajouter
                </button>
              </div>
            </form>
          )}

          {/* Social Links List with interactive toggle switches */}
          <div className="space-y-2.5">
            {links.map((link) => (
              <div
                key={link.id}
                className="flex items-center justify-between p-3.5 bg-[#18181b] rounded-2xl border border-slate-800/90 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center space-x-3 min-w-0 pr-2">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs"
                    style={{
                      backgroundColor:
                        link.type === 'linkedin'
                          ? '#0077b5'
                          : link.type === 'twitter'
                          ? '#0284c7'
                          : link.type === 'website'
                          ? '#475569'
                          : link.type === 'whatsapp'
                          ? '#16a34a'
                          : link.type === 'instagram'
                          ? '#e1306c'
                          : '#4f46e5',
                    }}
                  >
                    {getLinkIcon(link.type)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white leading-tight">{link.label}</p>
                    <p className="text-[11px] text-slate-400 font-mono truncate max-w-[170px]">{link.value}</p>
                  </div>
                </div>

                {/* Switch Toggle Button (Indigo Bento toggle) */}
                <button
                  type="button"
                  onClick={() => handleToggleLink(link.id)}
                  id={`toggle-link-${link.id}`}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    link.active ? 'bg-indigo-600' : 'bg-slate-800'
                  }`}
                  role="switch"
                  aria-checked={link.active}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                      link.active ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          {/* Sticky Save Changes Button */}
          <div className="pt-2">
            <button
              onClick={handleSaveAll}
              id="save-modifications-btn"
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 border border-indigo-500"
            >
              {savedFeedback ? (
                <>
                  <CheckCircle className="w-4 h-4 text-emerald-300" />
                  <span>Modifications Enregistrées !</span>
                </>
              ) : (
                <span>Enregistrer les modifications</span>
              )}
            </button>
          </div>
        </section>
      </main>

      {/* ConnectQR Bottom Navigation */}
      <div className="sticky bottom-0 z-30 bg-[#0d0d0d] border-t border-slate-800">
        <BottomNav currentScreen="dashboard" onSelectScreen={onNavigate} variant="connectqr" />
      </div>
    </div>
  );
};
