import React, { useState, useEffect } from 'react';
import { User, Card, CardLink, Scan, ScreenType, NetworkType, FormuleType } from '../../types';
import { NetworkIcon } from '../NetworkIcon';
import { resolveLinkUrl, NETWORK_META } from '../../utils/urlHelper';
import { getEffectiveFormule, getFormuleLabel } from '../../utils/formuleHelper';
import { getPublicProfileUrl } from '../../utils/router';
import { generateQrDataUrl } from '../../utils/qrcode';
import {
  QrCode,
  Share2,
  ExternalLink,
  Copy,
  Check,
  Download,
  Plus,
  ArrowUp,
  ArrowDown,
  Edit2,
  Trash2,
  LogOut,
  Sparkles,
  Globe,
  CheckCircle2,
  AlertCircle,
  Eye,
  Settings,
  X,
  User as UserIcon,
  Activity,
  TrendingUp,
  BarChart3,
  Calendar,
  Zap,
  Lock,
  ShieldAlert,
  Crown,
  Star,
  CheckCircle,
  Loader2,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface DashboardScreenProps {
  user: User;
  card: Card;
  links: CardLink[];
  scans: Scan[];
  onUpdateCard: (updatedCard: Card) => void;
  onAddLink: (link: Omit<CardLink, 'id' | 'cardId' | 'order'>) => void;
  onUpdateLink: (updatedLink: CardLink) => void;
  onToggleLink: (linkId: string) => void;
  onReorderLink: (linkId: string, direction: 'up' | 'down') => void;
  onDeleteLink: (linkId: string) => void;
  onLogout: () => void;
  onNavigate: (screen: ScreenType) => void;
  onViewPublicProfile: (slug: string) => void;
  allCards: Card[];
  onUpgradeFormule?: (newFormule: FormuleType) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  user,
  card,
  links,
  scans,
  onUpdateCard,
  onAddLink,
  onUpdateLink,
  onToggleLink,
  onReorderLink,
  onDeleteLink,
  onLogout,
  onNavigate,
  onViewPublicProfile,
  allCards,
  onUpgradeFormule,
}) => {
  const [copied, setCopied] = useState(false);
  const [isEditCardModalOpen, setIsEditCardModalOpen] = useState(false);
  const [isAddLinkModalOpen, setIsAddLinkModalOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [upgradeReason, setUpgradeReason] = useState<string>('');
  const [editingLink, setEditingLink] = useState<CardLink | null>(null);
  const [showScanHistory, setShowScanHistory] = useState(false);

  // Formule & Access rights
  const formule = getEffectiveFormule(user);
  const isStarter = formule === 'starter';
  const isPro = formule === 'pro';
  const isBusiness = formule === 'business' || formule === 'enterprise';
  const canEdit = !isStarter || user.role === 'admin';

  // Form states for Editing Card
  const [cardDisplayName, setCardDisplayName] = useState(card.displayName);
  const [cardSlug, setCardSlug] = useState(card.slug);
  const [cardLogoUrl, setCardLogoUrl] = useState(card.logoUrl || '');
  const [cardBio, setCardBio] = useState(card.bio || '');
  const [cardSlugError, setCardSlugError] = useState<string | null>(null);

  // Form states for New / Edited Link
  const [linkType, setLinkType] = useState<NetworkType>('instagram');
  const [linkValue, setLinkValue] = useState('');
  const [linkLabel, setLinkLabel] = useState('');
  const [linkActive, setLinkActive] = useState(true);

  // Sorted user links
  const userLinks = links
    .filter((l) => l.cardId === card.id)
    .sort((a, b) => a.order - b.order);

  const activeLinksCount = userLinks.filter((l) => l.active).length;

  // Date & Scan Metrics for this card
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  // All scans for this card
  const cardScans = (scans || []).filter((s) => s.card_id === card.id);

  // Scans in current month
  const monthlyScans = cardScans.filter((s) => {
    const d = new Date(s.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  // Scans today
  const todayScans = cardScans.filter((s) => {
    const d = new Date(s.date);
    return (
      d.getDate() === now.getDate() &&
      d.getMonth() === currentMonth &&
      d.getFullYear() === currentYear
    );
  });

  // French month name
  const currentMonthName = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' }).format(now);
  const formattedMonth = currentMonthName.charAt(0).toUpperCase() + currentMonthName.slice(1);

  const publicUrl = getPublicProfileUrl(card.slug);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [isQrLoading, setIsQrLoading] = useState<boolean>(true);

  // Generate QR code locally in real-time encoding EXACTLY publicUrl
  useEffect(() => {
    let isMounted = true;
    setIsQrLoading(true);
    generateQrDataUrl(publicUrl, {
      width: 360,
      margin: 2,
      color: { dark: '#000000', light: '#ffffff' },
      errorCorrectionLevel: 'M',
    }).then((dataUrl) => {
      if (isMounted) {
        setQrDataUrl(dataUrl);
        setIsQrLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [publicUrl]);

  const handleCopyPublicUrl = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    a.download = `qrcode-${card.slug}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Trigger Upgrade Modal with contextual reason
  const triggerUpgrade = (reason: string) => {
    setUpgradeReason(reason);
    setIsUpgradeModalOpen(true);
  };

  // Handle Instant Upgrade (for testing & UX)
  const handleUpgrade = (targetFormule: FormuleType) => {
    if (onUpgradeFormule) {
      onUpgradeFormule(targetFormule);
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.5 } });
      setIsUpgradeModalOpen(false);
    }
  };

  // Open Edit Card modal (Blocked in Starter)
  const handleOpenEditCard = () => {
    if (isStarter && user.role !== 'admin') {
      triggerUpgrade("L'accès au dashboard d'édition de la carte (nom, photo/logo, bio, slug) est réservé aux formules PRO et BUSINESS.");
      return;
    }
    setCardDisplayName(card.displayName);
    setCardSlug(card.slug);
    setCardLogoUrl(card.logoUrl || '');
    setCardBio(card.bio || '');
    setCardSlugError(null);
    setIsEditCardModalOpen(true);
  };

  // Save edited card
  const handleSaveCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (isStarter && user.role !== 'admin') {
      triggerUpgrade("L'enregistrement des modifications de carte est bloqué en formule Starter.");
      return;
    }
    setCardSlugError(null);

    const cleanSlug = cardSlug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-_]/g, '-');

    if (!cleanSlug) {
      setCardSlugError('Le slug ne peut pas être vide.');
      return;
    }

    // Check slug uniqueness
    const slugTaken = allCards.some((c) => c.id !== card.id && c.slug.toLowerCase() === cleanSlug);
    if (slugTaken) {
      setCardSlugError(`Le slug "${cleanSlug}" est déjà utilisé par une autre carte. Choisissez-en un autre.`);
      return;
    }

    onUpdateCard({
      ...card,
      displayName: cardDisplayName.trim(),
      slug: cleanSlug,
      logoUrl: cardLogoUrl.trim() || undefined,
      bio: cardBio.trim() || undefined,
    });

    setIsEditCardModalOpen(false);
    confetti({ particleCount: 40, spread: 50 });
  };

  // Open Add Link modal (Blocked in Starter)
  const handleOpenAddLink = () => {
    if (isStarter && user.role !== 'admin') {
      triggerUpgrade("L'accès au dashboard d'édition et l'ajout de nouveaux liens sont bloqués en formule Starter (limite stricte à 1 lien actif).");
      return;
    }
    setEditingLink(null);
    setLinkType('instagram');
    setLinkValue('');
    setLinkLabel('Instagram');
    setLinkActive(true);
    setIsAddLinkModalOpen(true);
  };

  // Open Edit Link modal (Blocked in Starter)
  const handleOpenEditLink = (link: CardLink) => {
    if (isStarter && user.role !== 'admin') {
      triggerUpgrade("La modification des liens existants est réservée aux formules PRO et BUSINESS.");
      return;
    }
    setEditingLink(link);
    setLinkType(link.type);
    setLinkValue(link.value);
    setLinkLabel(link.label);
    setLinkActive(link.active);
    setIsAddLinkModalOpen(true);
  };

  // Save new or edited link
  const handleSaveLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (isStarter && user.role !== 'admin') {
      triggerUpgrade("L'édition de liens est bloquée en formule Starter.");
      return;
    }
    if (!linkValue.trim()) return;

    const finalLabel = linkLabel.trim() || NETWORK_META[linkType].defaultLabel;

    if (editingLink) {
      onUpdateLink({
        ...editingLink,
        type: linkType,
        value: linkValue.trim(),
        label: finalLabel,
        active: linkActive,
      });
    } else {
      onAddLink({
        type: linkType,
        value: linkValue.trim(),
        label: finalLabel,
        active: linkActive,
      });
    }

    setIsAddLinkModalOpen(false);
    setEditingLink(null);
    confetti({ particleCount: 30, spread: 45 });
  };

  // Handle Toggle Link (In Starter: limited to max 1 active link)
  const handleToggleLinkClick = (link: CardLink) => {
    if (isStarter && user.role !== 'admin') {
      // If user is trying to activate a link while another is already active
      if (!link.active && activeLinksCount >= 1) {
        triggerUpgrade("Limite Formule Starter : Vous ne pouvez avoir qu'un seul lien actif en Starter. Désactivez votre autre lien d'abord ou passez en formule PRO / BUSINESS pour des liens illimités.");
        return;
      }
      triggerUpgrade("Le dashboard d'édition est bloqué en formule Starter. Passez en formule PRO ou BUSINESS pour modifier vos liens.");
      return;
    }
    onToggleLink(link.id);
  };

  // Handle Delete Link (Blocked in Starter)
  const handleDeleteLinkClick = (link: CardLink) => {
    if (isStarter && user.role !== 'admin') {
      triggerUpgrade("La suppression et la modification des liens sont bloquées en formule Starter.");
      return;
    }
    if (window.confirm(`Supprimer le lien "${link.label}" ?`)) {
      onDeleteLink(link.id);
    }
  };

  // Handle Reorder Link (Blocked in Starter)
  const handleReorderLinkClick = (linkId: string, direction: 'up' | 'down') => {
    if (isStarter && user.role !== 'admin') {
      triggerUpgrade("La réorganisation des liens est bloquée en formule Starter.");
      return;
    }
    onReorderLink(linkId, direction);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 flex flex-col justify-between pb-12">
      {/* Top Header */}
      <header className="bg-[#0a0a0a]/90 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-6 py-3.5 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/30">
              <QrCode className="w-4 h-4" />
            </div>
            <div>
              <h1 className="font-bold text-white text-sm sm:text-base tracking-tight leading-tight">
                Dashboard Client
              </h1>
              <p className="text-[11px] text-slate-400">
                Connecté en tant que <strong className="text-slate-200">{user.email}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onViewPublicProfile(card.slug)}
              id="view-public-page-header-btn"
              className="py-1.5 px-3 bg-[#18181b] hover:bg-slate-800 text-indigo-400 hover:text-indigo-300 border border-slate-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Voir ma page publique</span>
            </button>

            <button
              onClick={onLogout}
              id="logout-btn"
              className="py-1.5 px-3 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Se déconnecter"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 space-y-8 flex-1">
        {/* Welcome Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-semibold uppercase tracking-wider text-indigo-400 mb-1">
              <Sparkles className="w-3 h-3" /> Espace Carte de Visite & Liens
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Bonjour, {card.displayName}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Gérez votre carte de visite personnalisée, vos réseaux sociaux et votre QR code.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenEditCard}
              id="open-edit-card-btn"
              className={`py-2.5 px-4 rounded-xl text-xs font-semibold border flex items-center gap-2 transition-colors ${
                isStarter
                  ? 'bg-amber-950/20 hover:bg-amber-950/40 text-amber-300 border-amber-500/30'
                  : 'bg-[#18181b] hover:bg-slate-800 text-white border-slate-800'
              }`}
            >
              {isStarter ? <Lock className="w-4 h-4 text-amber-400" /> : <Settings className="w-4 h-4 text-indigo-400" />}
              <span>{isStarter ? 'Paramètres (Verrouillé)' : 'Paramètres de la Carte'}</span>
            </button>

            <button
              onClick={() => onViewPublicProfile(card.slug)}
              className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/30 border border-indigo-500 flex items-center gap-2 transition-all active:scale-[0.98]"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Ouvrir /u/{card.slug}</span>
            </button>
          </div>
        </div>

        {/* SUBSCRIPTION FORMULE STATUS BANNER */}
        {isStarter ? (
          <div
            id="starter-restriction-banner"
            className="p-5 rounded-2xl bg-gradient-to-r from-amber-950/30 via-[#16141a] to-indigo-950/30 border border-amber-500/40 text-amber-200 shadow-xl space-y-3 animate-in fade-in duration-200"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-extrabold text-white text-sm">
                      Formule STARTER — Dashboard d'édition bloqué
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold uppercase">
                      1 lien actif max
                    </span>
                  </div>
                  <p className="text-xs text-amber-200/80 leading-relaxed mt-0.5">
                    En formule Starter, l'édition de vos informations (nom, bio, logo, slug) et l'ajout de nouveaux liens sont restreints.
                    Votre page publique <span className="font-mono text-white font-semibold">/u/{card.slug}</span> affiche 1 seul lien actif.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => triggerUpgrade("Passez en formule PRO pour débloquer l'édition illimitée et la personnalisation complète.")}
                  id="upgrade-to-pro-banner-btn"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/30 border border-indigo-500 transition-all flex items-center gap-1.5 active:scale-[0.98]"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Passer en PRO (29€/m)</span>
                </button>
                <button
                  onClick={() => triggerUpgrade("Comparez les formules Starter, Pro et Business")}
                  className="px-3 py-2 bg-[#18181b] hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-semibold border border-slate-700 transition-colors"
                >
                  Détails
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-3.5 px-4 rounded-2xl bg-indigo-950/20 border border-indigo-500/30 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center space-x-2.5">
              {isBusiness ? (
                <Crown className="w-4 h-4 text-purple-400" />
              ) : (
                <Star className="w-4 h-4 text-indigo-400" />
              )}
              <span className="font-bold text-white">
                {isBusiness ? '👑 Formule BUSINESS' : '⭐ Formule PRO'}
              </span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" />
                Accès complet au dashboard d'édition & liens illimités
              </span>
            </div>
            <button
              onClick={() => triggerUpgrade("Gérer ou tester les différentes formules")}
              className="text-[11px] text-indigo-300 hover:text-white underline font-medium self-start sm:self-auto"
            >
              Changer de formule
            </button>
          </div>
        )}

        {/* SECTION 1: STATISTIQUES DES SCANS (Nombre de scans du mois & métriques) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                <BarChart3 className="w-3.5 h-3.5" />
              </div>
              <h3 className="text-sm font-bold text-slate-200 tracking-tight">
                Statistiques des Scans QR Code
              </h3>
            </div>

            <button
              onClick={() => setShowScanHistory(!showScanHistory)}
              id="toggle-scan-history-btn"
              className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 font-medium transition-colors"
            >
              <Activity className="w-3.5 h-3.5" />
              <span>{showScanHistory ? 'Masquer l\'historique' : 'Voir l\'historique des scans'}</span>
            </button>
          </div>

          {/* Bento Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Primary Stat: SCANS DU MOIS (Requested feature) */}
            <div
              id="monthly-scans-card"
              className="relative overflow-hidden bg-gradient-to-br from-[#121124] via-[#111116] to-[#0d0d12] rounded-[1.75rem] p-5 border border-indigo-500/30 shadow-xl shadow-indigo-950/20 flex flex-col justify-between group hover:border-indigo-500/50 transition-all"
            >
              <div className="absolute top-0 right-0 w-28 h-28 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between pb-3">
                <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  Scans du mois
                </span>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold font-mono">
                  {formattedMonth}
                </span>
              </div>

              <div className="space-y-1 my-1">
                <div className="flex items-baseline space-x-2">
                  <span
                    id="monthly-scans-count"
                    className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight group-hover:text-indigo-200 transition-colors"
                  >
                    {monthlyScans.length}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    scan{monthlyScans.length > 1 ? 's' : ''}
                  </span>
                </div>
                <p className="text-[11px] text-indigo-300/80 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-emerald-400" />
                  <span>Enregistré automatiquement à chaque visite de /u/{card.slug}</span>
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Tracking temps réel actif
                </span>
                <span className="font-mono text-slate-500">table: scans</span>
              </div>
            </div>

            {/* Stat 2: SCANS AUJOURD'HUI */}
            <div className="bg-[#111111] rounded-[1.75rem] p-5 border border-slate-800 shadow-xl flex flex-col justify-between hover:border-slate-700 transition-all">
              <div className="flex items-center justify-between pb-3">
                <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  Scans aujourd'hui
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[10px] font-bold">
                  24h
                </span>
              </div>

              <div className="space-y-1 my-1">
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    {todayScans.length}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    scan{todayScans.length > 1 ? 's' : ''}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Visiteurs ayant scanné ou chargé la carte aujourd'hui
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 text-[10px] text-slate-500 flex items-center justify-between">
                <span>Dernier scan</span>
                <span className="font-mono text-slate-400">
                  {cardScans.length > 0
                    ? new Date(cardScans[0].date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
                    : 'Aucun'}
                </span>
              </div>
            </div>

            {/* Stat 3: TOTAL CUMULÉ DE LA CARTE */}
            <div className="bg-[#111111] rounded-[1.75rem] p-5 border border-slate-800 shadow-xl flex flex-col justify-between hover:border-slate-700 transition-all">
              <div className="flex items-center justify-between pb-3">
                <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-cyan-400" />
                  Total Scans Cumulés
                </span>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[10px] font-bold">
                  Global
                </span>
              </div>

              <div className="space-y-1 my-1">
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    {cardScans.length}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    total
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Total historique de toutes les visites enregistrées
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 text-[10px] text-slate-500 flex items-center justify-between">
                <span>Carte ID</span>
                <span className="font-mono text-indigo-400">{card.id}</span>
              </div>
            </div>
          </div>

          {/* Collapsible Recent Scan Logs */}
          {showScanHistory && (
            <div className="bg-[#111111] rounded-2xl p-4 sm:p-5 border border-slate-800 shadow-xl space-y-3 animate-in fade-in duration-200">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold text-white">
                    Journal des Scans récents ({cardScans.length} entrées)
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-400 font-mono">
                    table: scans (card_id, date)
                  </span>
                </div>
                <span className="text-[10px] text-slate-400">Tri par date décroissante</span>
              </div>

              {cardScans.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-4">
                  Aucun scan enregistré pour le moment. Chargez la page publique /u/{card.slug} pour créer une entrée.
                </p>
              ) : (
                <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
                  {cardScans.slice(0, 15).map((s, idx) => {
                    const scanDate = new Date(s.date);
                    const isToday =
                      scanDate.getDate() === now.getDate() &&
                      scanDate.getMonth() === currentMonth &&
                      scanDate.getFullYear() === currentYear;

                    return (
                      <div
                        key={s.id || idx}
                        className="flex items-center justify-between p-2 rounded-xl bg-[#161618] border border-slate-800/80 text-xs"
                      >
                        <div className="flex items-center space-x-2.5">
                          <div className={`w-2 h-2 rounded-full ${isToday ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`} />
                          <span className="font-mono text-slate-300 text-[11px]">
                            {scanDate.toLocaleDateString('fr-FR', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                          <span className="font-mono text-slate-400 text-[11px]">
                            {scanDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                          </span>
                        </div>

                        <div className="flex items-center space-x-2 text-[10px] font-mono text-slate-400">
                          <span className="px-1.5 py-0.5 rounded bg-[#1f1f23] text-indigo-300">
                            card_id: {s.card_id}
                          </span>
                          <span className="text-emerald-400 hidden sm:inline">
                            {isToday ? "Aujourd'hui" : 'Enregistré'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>

        {/* SECTION 2: Bento Grid with CARD PREVIEW & QR CODE */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card Visual Preview (7 cols) */}
          <div className="md:col-span-7 bg-[#111111] rounded-[2rem] p-6 border border-slate-800 shadow-xl space-y-5 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-white text-sm">Aperçu de votre Carte</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  /u/{card.slug}
                </span>
              </div>

              <button
                onClick={handleOpenEditCard}
                className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-semibold"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Modifier</span>
              </button>
            </div>

            {/* Virtual Card Graphic */}
            <div className="w-full rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-slate-900 via-[#161618] to-slate-950 border border-slate-700/80 shadow-2xl relative overflow-hidden space-y-4">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-indigo-500 shadow-lg bg-slate-900 shrink-0">
                  {card.logoUrl ? (
                    <img src={card.logoUrl} alt={card.displayName} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-indigo-600 text-white text-xl font-bold">
                      {card.displayName.charAt(0)}
                    </div>
                  )}
                </div>

                <div className="min-w-0 space-y-1">
                  <h3 className="text-lg sm:text-xl font-extrabold text-white truncate">
                    {card.displayName}
                  </h3>
                  {card.bio && (
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                      {card.bio}
                    </p>
                  )}
                  <p className="text-[11px] font-mono text-indigo-400 truncate">
                    {publicUrl}
                  </p>
                </div>
              </div>

              {/* Mini links active count summary */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>
                  {userLinks.filter((l) => l.active).length} réseau(x) actif(s) sur la page
                </span>
                <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  En ligne
                </span>
              </div>
            </div>

            {/* URL Public Share Box */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400">URL Publique de votre profil</label>
              <div className="flex items-center space-x-2 p-2 bg-[#18181b] rounded-xl border border-slate-800 text-xs">
                <Globe className="w-4 h-4 text-indigo-400 shrink-0 ml-1" />
                <span className="text-slate-300 font-mono truncate flex-1">{publicUrl}</span>
                <button
                  onClick={handleCopyPublicUrl}
                  id="copy-public-link-btn"
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold flex items-center gap-1 transition-colors shadow-sm shrink-0"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copié !' : 'Copier'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* QR Code Card (5 cols) */}
          <div className="md:col-span-5 bg-[#111111] rounded-[2rem] p-6 border border-slate-800 shadow-xl flex flex-col items-center justify-between text-center space-y-4">
            <div className="w-full flex items-center justify-between border-b border-slate-800/80 pb-3">
              <span className="font-bold text-white text-sm">QR Code Généré</span>
              <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> URL Directe
              </span>
            </div>

            {/* QR Image Display */}
            <div className="p-3.5 bg-white rounded-2xl shadow-xl border border-slate-700 w-48 h-48 flex items-center justify-center relative">
              {isQrLoading || !qrDataUrl ? (
                <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center rounded-xl animate-pulse text-slate-400 text-xs">
                  <Loader2 className="w-6 h-6 animate-spin text-indigo-600 mb-1" />
                  <span>Génération QR...</span>
                </div>
              ) : (
                <img
                  src={qrDataUrl}
                  alt={`QR Code officiel pour ${publicUrl}`}
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            <div className="space-y-1 text-center w-full">
              <p className="text-xs text-slate-300 font-medium">
                Scan instantané vers votre profil public :
              </p>
              <p className="text-[11px] font-mono text-indigo-300 bg-[#161618] px-2.5 py-1.5 rounded-lg border border-slate-800 break-all select-all">
                {publicUrl}
              </p>
            </div>

            {/* QR Actions */}
            <div className="grid grid-cols-2 gap-2 w-full pt-1">
              <button
                onClick={handleDownloadQr}
                id="download-qr-btn"
                disabled={!qrDataUrl}
                className="py-2 px-3 bg-[#18181b] hover:bg-slate-800 disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border border-slate-800 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-indigo-400" />
                <span>Télécharger HD</span>
              </button>

              <button
                onClick={handleCopyPublicUrl}
                className="py-2 px-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-indigo-600/20"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Partager</span>
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 2: GESTION DES LIENS (Add, Reorder, Toggle Active, Delete) */}
        <section className="bg-[#111111] rounded-[2rem] p-6 border border-slate-800 shadow-xl space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800/80 gap-3">
            <div>
              <h3 className="text-lg font-bold text-white">Gestion de vos Réseaux & Liens</h3>
              <p className="text-xs text-slate-400">
                Ajoutez vos coordonnées, réorganisez l'ordre d'affichage et activez/désactivez les liens en temps réel.
              </p>
            </div>

            <button
              onClick={handleOpenAddLink}
              id="add-new-link-dashboard-btn"
              className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 border border-indigo-500 transition-all active:scale-[0.98]"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter un Réseau / Lien</span>
            </button>
          </div>

          {/* Links List */}
          {userLinks.length === 0 ? (
            <div className="p-8 text-center bg-[#18181b] rounded-2xl border border-slate-800 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto">
                <Plus className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-white text-sm">Aucun lien configuré</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Ajoutez votre WhatsApp, Instagram, TikTok, site web ou numéro pour que vos contacts puissent vous joindre.
              </p>
              <button
                onClick={handleOpenAddLink}
                className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Ajouter mon premier lien</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {userLinks.map((link, index) => {
                const meta = NETWORK_META[link.type] || NETWORK_META.custom;
                const isFirst = index === 0;
                const isLast = index === userLinks.length - 1;

                return (
                  <div
                    key={link.id}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-[#161618] rounded-2xl border transition-all duration-200 gap-3 ${
                      link.active
                        ? 'border-slate-800 hover:border-slate-700'
                        : 'border-slate-900 opacity-60 bg-[#111111]'
                    }`}
                  >
                    {/* Left: Icon, Label, Value */}
                    <div className="flex items-center space-x-3.5 min-w-0 flex-1">
                      {/* Reorder Buttons (Up / Down) */}
                      <div className="flex flex-col space-y-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleReorderLinkClick(link.id, 'up')}
                          disabled={isFirst || isStarter}
                          className={`p-1 rounded-lg border text-xs transition-colors ${
                            isFirst || isStarter
                              ? 'text-slate-600 border-slate-800/40 cursor-not-allowed opacity-50'
                              : 'text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-white'
                          }`}
                          title={isStarter ? "Réorganisation bloquée en Starter" : "Monter"}
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReorderLinkClick(link.id, 'down')}
                          disabled={isLast || isStarter}
                          className={`p-1 rounded-lg border text-xs transition-colors ${
                            isLast || isStarter
                              ? 'text-slate-600 border-slate-800/40 cursor-not-allowed opacity-50'
                              : 'text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-white'
                          }`}
                          title={isStarter ? "Réorganisation bloquée en Starter" : "Descendre"}
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Network Icon */}
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-md"
                        style={{ backgroundColor: meta.accentColor }}
                      >
                        <NetworkIcon type={link.type} className="w-5 h-5 text-white" />
                      </div>

                      {/* Texts */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center space-x-2">
                          <p className="text-sm font-bold text-white truncate">{link.label}</p>
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.2 rounded-full border ${
                              link.active
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                : 'bg-slate-800 text-slate-500 border-slate-700'
                            }`}
                          >
                            {link.active ? 'Actif' : 'Désactivé'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 font-mono truncate max-w-[280px]">
                          {link.value}
                        </p>
                      </div>
                    </div>

                    {/* Right: Toggle Switch + Edit + Delete */}
                    <div className="flex items-center justify-between sm:justify-end space-x-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                      {/* Active / Inactive Toggle Switch */}
                      <div className="flex items-center space-x-2">
                        <span className="text-[11px] text-slate-400 hidden sm:inline">
                          {link.active ? 'Visible' : 'Masqué'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleToggleLinkClick(link)}
                          id={`toggle-link-${link.id}`}
                          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                            link.active ? 'bg-indigo-600' : 'bg-slate-800'
                          }`}
                          role="switch"
                          aria-checked={link.active}
                        >
                          <span
                            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out ${
                              link.active ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>

                      {/* Edit Button */}
                      <button
                        type="button"
                        onClick={() => handleOpenEditLink(link)}
                        className={`p-2 rounded-xl border text-xs transition-colors flex items-center gap-1 ${
                          isStarter
                            ? 'bg-[#18181b] text-slate-500 border-slate-800 hover:text-amber-300 hover:border-amber-500/30'
                            : 'bg-[#18181b] hover:bg-slate-800 text-slate-300 hover:text-white border-slate-800'
                        }`}
                        title={isStarter ? "Édition bloquée en formule Starter" : "Modifier ce lien"}
                      >
                        {isStarter ? <Lock className="w-3.5 h-3.5 text-amber-400/80" /> : <Edit2 className="w-4 h-4" />}
                      </button>

                      {/* Delete Button */}
                      <button
                        type="button"
                        onClick={() => handleDeleteLinkClick(link)}
                        className={`p-2 rounded-xl border text-xs transition-colors ${
                          isStarter
                            ? 'bg-[#18181b] text-slate-600 border-slate-800 hover:text-amber-300'
                            : 'bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20'
                        }`}
                        title={isStarter ? "Suppression bloquée en formule Starter" : "Supprimer"}
                      >
                        {isStarter ? <Lock className="w-3.5 h-3.5 text-slate-500" /> : <Trash2 className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* MODAL 1: EDIT CARD INFO (DisplayName, Slug, Logo, Bio) */}
      {isEditCardModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#111111] text-slate-100 rounded-[2.5rem] p-6 sm:p-7 max-w-lg w-full shadow-2xl border border-slate-800 my-8 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-semibold text-indigo-400 mb-1">
                  <Settings className="w-3 h-3" /> Paramètres de la Carte
                </div>
                <h3 className="text-lg font-bold text-white">Personnaliser votre Carte</h3>
                <p className="text-xs text-slate-400">Modifiez le nom, le slug unique de l'URL et votre photo</p>
              </div>
              <button
                onClick={() => setIsEditCardModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 border border-transparent hover:border-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {cardSlugError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{cardSlugError}</span>
              </div>
            )}

            <form onSubmit={handleSaveCard} className="space-y-4 text-xs">
              {/* Display Name */}
              <div className="space-y-1.5">
                <label className="block font-semibold text-slate-300">Nom affiché sur la carte</label>
                <input
                  type="text"
                  required
                  value={cardDisplayName}
                  onChange={(e) => setCardDisplayName(e.target.value)}
                  className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl text-xs outline-none focus:border-indigo-500"
                  placeholder="ex: Alex Rivers"
                />
              </div>

              {/* Slug unique */}
              <div className="space-y-1.5">
                <label className="block font-semibold text-slate-300">
                  Slug unique pour l'URL publique (<span className="text-indigo-400 font-mono">/u/[slug]</span>)
                </label>
                <div className="flex items-center">
                  <span className="p-2.5 bg-slate-900 border border-r-0 border-slate-800 rounded-l-xl text-slate-500 font-mono text-xs">
                    /u/
                  </span>
                  <input
                    type="text"
                    required
                    value={cardSlug}
                    onChange={(e) => setCardSlug(e.target.value)}
                    className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-r-xl text-xs font-mono outline-none focus:border-indigo-500"
                    placeholder="mon-nom-unique"
                  />
                </div>
                <p className="text-[11px] text-slate-500">
                  Ce slug définit l'adresse exacte que le QR code va encoder.
                </p>
              </div>

              {/* Logo / Avatar URL */}
              <div className="space-y-1.5">
                <label className="block font-semibold text-slate-300">Logo ou Photo (URL)</label>
                <input
                  type="url"
                  value={cardLogoUrl}
                  onChange={(e) => setCardLogoUrl(e.target.value)}
                  className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl text-xs outline-none focus:border-indigo-500"
                  placeholder="https://images.unsplash.com/photo-..."
                />
              </div>

              {/* Bio / Tagline */}
              <div className="space-y-1.5">
                <label className="block font-semibold text-slate-300">Courte Bio / Description</label>
                <textarea
                  rows={2}
                  value={cardBio}
                  onChange={(e) => setCardBio(e.target.value)}
                  className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl text-xs outline-none focus:border-indigo-500"
                  placeholder="Titre professionnel, slogan ou présentation courte..."
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setIsEditCardModalOpen(false)}
                  className="px-4 py-2.5 border border-slate-800 text-slate-300 font-semibold rounded-xl hover:bg-slate-800"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 border border-indigo-500 transition-all"
                >
                  Enregistrer les modifications
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: ADD / EDIT LINK */}
      {isAddLinkModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#111111] text-slate-100 rounded-[2.5rem] p-6 sm:p-7 max-w-md w-full shadow-2xl border border-slate-800 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">
                  {editingLink ? 'Modifier le lien' : 'Ajouter un Réseau / Lien'}
                </h3>
                <p className="text-xs text-slate-400">
                  Choisissez le réseau et renseignez votre identifiant ou URL
                </p>
              </div>
              <button
                onClick={() => setIsAddLinkModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 border border-transparent hover:border-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveLink} className="space-y-4 text-xs">
              {/* Select Network Type */}
              <div className="space-y-1.5">
                <label className="block font-semibold text-slate-300">Type de Réseau</label>
                <select
                  value={linkType}
                  onChange={(e) => {
                    const nextType = e.target.value as NetworkType;
                    setLinkType(nextType);
                    // Update default label if not custom modified
                    if (!editingLink) {
                      setLinkLabel(NETWORK_META[nextType].defaultLabel);
                    }
                  }}
                  className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl text-xs outline-none focus:border-indigo-500"
                >
                  <option value="whatsapp">WhatsApp (Ouvre wa.me/[numéro])</option>
                  <option value="instagram">Instagram</option>
                  <option value="tiktok">TikTok</option>
                  <option value="snapchat">Snapchat</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="twitter">X (Twitter)</option>
                  <option value="website">Site Web / Portfolio</option>
                  <option value="phone">Numéro de Téléphone (Appel direct)</option>
                  <option value="email">Adresse Email</option>
                  <option value="custom">Lien Personnalisé</option>
                </select>
              </div>

              {/* Value Input */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="block font-semibold text-slate-300">Valeur (Pseudo, Numéro ou URL)</label>
                  <span className="text-[10px] text-indigo-400 font-mono">
                    {NETWORK_META[linkType]?.prefixText}
                  </span>
                </div>
                <input
                  type="text"
                  required
                  value={linkValue}
                  onChange={(e) => setLinkValue(e.target.value)}
                  placeholder={NETWORK_META[linkType]?.placeholder || 'Entrez la valeur'}
                  className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl text-xs outline-none focus:border-indigo-500 font-mono"
                />
                {linkType === 'whatsapp' && (
                  <p className="text-[11px] text-emerald-400">
                    💡 Pour WhatsApp, entrez votre numéro avec l'indicatif international (ex: +33612345678).
                  </p>
                )}
              </div>

              {/* Custom Label */}
              <div className="space-y-1.5">
                <label className="block font-semibold text-slate-300">Libellé du Bouton</label>
                <input
                  type="text"
                  required
                  value={linkLabel}
                  onChange={(e) => setLinkLabel(e.target.value)}
                  placeholder="ex: Mon Instagram, WhatsApp Direct..."
                  className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl text-xs outline-none focus:border-indigo-500"
                />
              </div>

              {/* Active Toggle */}
              <div className="flex items-center justify-between p-3 bg-[#18181b] rounded-xl border border-slate-800">
                <div>
                  <p className="font-semibold text-white">Activer ce lien immédiatement</p>
                  <p className="text-[11px] text-slate-400">Sera visible sur votre page publique /u/{card.slug}</p>
                </div>
                <input
                  type="checkbox"
                  checked={linkActive}
                  onChange={(e) => setLinkActive(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded bg-[#111111] border-slate-700 focus:ring-indigo-500"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setIsAddLinkModalOpen(false)}
                  className="px-4 py-2 border border-slate-800 text-slate-300 rounded-xl font-semibold hover:bg-slate-800"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-md shadow-indigo-600/30 border border-indigo-500"
                >
                  {editingLink ? 'Mettre à jour' : 'Ajouter le lien'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: UPGRADE FORMULE / SUBSCRIPTION MODAL */}
      {isUpgradeModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0f0f12] text-slate-100 rounded-[2.5rem] p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-indigo-500/30 my-8 space-y-6 animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-800/80 pb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-[10px] font-bold uppercase tracking-wider text-indigo-400 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Formules & Accès Dashboard
                </div>
                <h3 className="text-xl font-extrabold text-white tracking-tight">
                  Choisissez votre Formule VORTEX QR
                </h3>
                {upgradeReason ? (
                  <p className="text-xs text-amber-300/90 mt-1 font-medium bg-amber-950/30 border border-amber-500/20 p-2 rounded-xl">
                    🔒 {upgradeReason}
                  </p>
                ) : (
                  <p className="text-xs text-slate-400 mt-0.5">
                    Débloquez l'édition complète et des liens illimités avec les formules Pro et Business.
                  </p>
                )}
              </div>
              <button
                onClick={() => setIsUpgradeModalOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 border border-transparent hover:border-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 3-Tier Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
              {/* STARTER */}
              <div
                className={`p-4 rounded-2xl border flex flex-col justify-between space-y-3 transition-all ${
                  isStarter
                    ? 'bg-slate-900/90 border-slate-700 ring-1 ring-slate-500'
                    : 'bg-[#141416] border-slate-800/80 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-slate-200 text-sm">STARTER</span>
                    {isStarter && (
                      <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[9px] font-bold uppercase border border-slate-700">
                        Actuel
                      </span>
                    )}
                  </div>
                  <div className="text-lg font-extrabold text-white">
                    0€ <span className="text-[10px] font-normal text-slate-400">/ gratuit</span>
                  </div>
                  <ul className="space-y-1.5 text-[11px] text-slate-400 pt-1">
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span><strong>1 seul lien</strong> actif</span>
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Scans illimités & journal</span>
                    </li>
                    <li className="flex items-center gap-1.5 text-slate-300">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Page /u/[slug] hébergée</span>
                    </li>
                    <li className="flex items-center gap-1.5 text-rose-400/90 pt-1">
                      <X className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      <span>Dashboard d'édition <strong>bloqué</strong></span>
                    </li>
                    <li className="flex items-center gap-1.5 text-rose-400/90">
                      <X className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      <span>Pas de modif slug/photo</span>
                    </li>
                  </ul>
                </div>

                {!isStarter ? (
                  <button
                    onClick={() => handleUpgrade('starter')}
                    className="w-full py-2 bg-[#1c1c20] hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold border border-slate-700 transition-colors"
                  >
                    Tester Starter (Verrouiller)
                  </button>
                ) : (
                  <div className="w-full py-1.5 text-center text-[10px] font-mono text-slate-500 bg-slate-950/60 rounded-xl">
                    Formule active
                  </div>
                )}
              </div>

              {/* PRO (Highlighted) */}
              <div
                className={`p-4 rounded-2xl border flex flex-col justify-between space-y-3 relative transition-all ${
                  isPro
                    ? 'bg-indigo-950/40 border-indigo-500 ring-2 ring-indigo-500 shadow-xl shadow-indigo-950/50'
                    : 'bg-gradient-to-b from-indigo-950/30 via-[#141320] to-[#111116] border-indigo-500/50 shadow-lg'
                }`}
              >
                <div className="absolute -top-2.5 right-4 px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[9px] font-bold uppercase tracking-wider shadow-sm">
                  ⭐ Recommandé
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-indigo-300 text-sm">PRO</span>
                    {isPro && (
                      <span className="px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[9px] font-bold uppercase">
                        Actuel
                      </span>
                    )}
                  </div>
                  <div className="text-lg font-extrabold text-white">
                    29€ <span className="text-[10px] font-normal text-indigo-300">/ mois</span>
                  </div>
                  <ul className="space-y-1.5 text-[11px] text-slate-300 pt-1">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span><strong>Liens actifs illimités</strong></span>
                    </li>
                    <li className="flex items-center gap-1.5 text-emerald-300 font-semibold">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>Dashboard d'édition <strong>débloqué</strong></span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>Personnalisation nom, bio, photo</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>Modification du <strong>slug</strong></span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>QR Code HD téléchargeable</span>
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => handleUpgrade('pro')}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition-all shadow-md active:scale-[0.98] ${
                    isPro
                      ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 cursor-default'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-400 shadow-indigo-600/40'
                  }`}
                >
                  {isPro ? 'Formule PRO active' : 'Activer la formule PRO (29€/m)'}
                </button>
              </div>

              {/* BUSINESS */}
              <div
                className={`p-4 rounded-2xl border flex flex-col justify-between space-y-3 transition-all ${
                  isBusiness
                    ? 'bg-purple-950/40 border-purple-500 ring-2 ring-purple-500 shadow-xl shadow-purple-950/50'
                    : 'bg-[#14131d] border-purple-500/30 hover:border-purple-500/60'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-purple-300 text-sm">BUSINESS</span>
                    {isBusiness && (
                      <span className="px-2 py-0.5 rounded-full bg-purple-600 text-white text-[9px] font-bold uppercase">
                        Actuel
                      </span>
                    )}
                  </div>
                  <div className="text-lg font-extrabold text-white">
                    99€ <span className="text-[10px] font-normal text-purple-300">/ mois</span>
                  </div>
                  <ul className="space-y-1.5 text-[11px] text-slate-300 pt-1">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span><strong>Tout le forfait PRO inclus</strong></span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span>Multi-cartes & équipe</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span>Analytics approfondies</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span>Support prioritaire 24/7</span>
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => handleUpgrade('business')}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition-all shadow-md active:scale-[0.98] ${
                    isBusiness
                      ? 'bg-purple-600/30 text-purple-300 border border-purple-500/40 cursor-default'
                      : 'bg-purple-600 hover:bg-purple-500 text-white border border-purple-400 shadow-purple-600/30'
                  }`}
                >
                  {isBusiness ? 'Formule BUSINESS active' : 'Activer BUSINESS (99€/m)'}
                </button>
              </div>
            </div>

            {/* Footer Notice */}
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span>Test instantané : Cliquez sur une formule pour l'appliquer en direct.</span>
              <button
                onClick={() => setIsUpgradeModalOpen(false)}
                className="px-4 py-1.5 bg-[#18181b] hover:bg-slate-800 text-slate-300 rounded-xl font-semibold border border-slate-800"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
