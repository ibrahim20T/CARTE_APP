import React, { useState, useEffect } from 'react';
import { Card, CardLink, ScreenType, User } from '../../types';
import { NetworkIcon } from '../NetworkIcon';
import { resolveLinkUrl, NETWORK_META } from '../../utils/urlHelper';
import { getEffectiveFormule } from '../../utils/formuleHelper';
import { getPublicProfileUrl } from '../../utils/router';
import { getCardBySlugDirect } from '../../services/firestoreService';
import {
  Share2,
  Check,
  Download,
  ExternalLink,
  QrCode,
  Search,
  Loader2,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PublicProfileScreenProps {
  cards: Card[];
  links: CardLink[];
  users?: User[];
  currentSlug: string;
  onSelectSlug?: (slug: string) => void;
  onNavigate?: (screen: ScreenType) => void;
  isLoggedIn?: boolean;
  onRecordScan?: (cardId: string) => void;
  isLoading?: boolean;
}

export const PublicProfileScreen: React.FC<PublicProfileScreenProps> = ({
  cards,
  links,
  users = [],
  currentSlug,
  onRecordScan,
  isLoading = false,
}) => {
  const [copied, setCopied] = useState(false);
  const [directCardData, setDirectCardData] = useState<{
    card: Card | null;
    links: CardLink[];
    user: User | null;
  } | null>(null);
  const [isDirectSearching, setIsDirectSearching] = useState(false);

  // Primary: Find in reactive cards prop
  const activeLocalCard = cards.find((c) => c.slug.toLowerCase() === currentSlug.toLowerCase());

  // Direct Firestore query fallback if not found in prop (e.g. freshly created on another device)
  useEffect(() => {
    if (!activeLocalCard && currentSlug) {
      let isMounted = true;
      setIsDirectSearching(true);
      getCardBySlugDirect(currentSlug)
        .then((result) => {
          if (isMounted) {
            setDirectCardData(result);
            setIsDirectSearching(false);
          }
        })
        .catch(() => {
          if (isMounted) setIsDirectSearching(false);
        });
      return () => {
        isMounted = false;
      };
    } else {
      setDirectCardData(null);
      setIsDirectSearching(false);
    }
  }, [activeLocalCard, currentSlug]);

  const card = activeLocalCard || directCardData?.card || null;
  const currentCardLinks = activeLocalCard
    ? links.filter((l) => l.cardId === activeLocalCard.id)
    : directCardData?.links || [];

  // Record a scan entry in Firestore every time /u/[slug] is loaded for this card
  useEffect(() => {
    if (card && onRecordScan) {
      onRecordScan(card.id);
    }
  }, [card?.id, onRecordScan]);

  // Find owner user to check their formule
  const cardOwner = card
    ? users.find((u) => u.id === card.userId) || directCardData?.user || null
    : null;
  const ownerFormule = getEffectiveFormule(cardOwner);
  const isOwnerStarter = ownerFormule === 'starter';

  // Get active links for this card, sorted by order
  const rawActiveLinks = currentCardLinks
    .filter((l) => l.active)
    .sort((a, b) => a.order - b.order);

  // En starter: STRICTEMENT limité à 1 lien actif affiché
  const activeLinks = isOwnerStarter ? rawActiveLinks.slice(0, 1) : rawActiveLinks;

  const publicUrl = getPublicProfileUrl(currentSlug);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadVCard = () => {
    if (!card) return;
    const vcardLines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${card.displayName}`,
      card.bio ? `NOTE:${card.bio}` : '',
      `URL:${publicUrl}`,
    ];

    // Add phone or email from links if present
    const phoneLink = currentCardLinks.find(
      (l) => l.type === 'phone' || l.type === 'whatsapp'
    );
    if (phoneLink) {
      vcardLines.push(`TEL;TYPE=CELL:${phoneLink.value}`);
    }

    const emailLink = currentCardLinks.find((l) => l.type === 'email');
    if (emailLink) {
      vcardLines.push(`EMAIL;TYPE=WORK:${emailLink.value}`);
    }

    vcardLines.push('END:VCARD');

    const blob = new Blob([vcardLines.filter(Boolean).join('\r\n')], {
      type: 'text/vcard;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${card.slug}-contact.vcf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen w-full bg-[#050505] text-slate-100 flex flex-col items-center justify-between px-4 py-8 sm:py-12">
      {/* Main Public Profile Content - Mobile Priority, Centered & Purely Standalone */}
      <main className="w-full max-w-md mx-auto my-auto flex flex-col items-center justify-center space-y-6">
        {isLoading || isDirectSearching ? (
          /* Loading State */
          <div className="w-full bg-[#111111] border border-slate-800 rounded-[2rem] p-12 text-center space-y-4 shadow-2xl flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            <p className="text-xs text-slate-400">Chargement de la carte VORTEX...</p>
          </div>
        ) : !card ? (
          /* Profile Not Found State */
          <div className="w-full bg-[#111111] border border-slate-800 rounded-[2rem] p-8 text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto">
              <Search className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-white">Profil introuvable</h2>
            <p className="text-xs text-slate-400">
              Aucune carte de visite n'est associée à l'adresse{' '}
              <span className="font-mono text-indigo-300">/u/{currentSlug}</span>.
            </p>
          </div>
        ) : (
          /* Real Public Card Profile */
          <div className="w-full space-y-6 animate-in fade-in duration-300">
            {/* Header Section: Logo / Avatar & Display Name */}
            <div className="flex flex-col items-center text-center space-y-3">
              {/* Avatar / Logo */}
              <div className="relative group">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl bg-slate-900 ring-2 ring-indigo-500/30 p-0.5">
                  {card.logoUrl ? (
                    <img
                      src={card.logoUrl}
                      alt={card.displayName}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-600 to-violet-700 text-white text-2xl font-bold rounded-full">
                      {card.displayName.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                {/* Formule Badge */}
                <div className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-[10px] font-bold text-indigo-400 shadow-md">
                  {ownerFormule.toUpperCase()}
                </div>
              </div>

              {/* Display Name & Verification */}
              <div className="space-y-1">
                <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center justify-center gap-1.5">
                  <span>{card.displayName}</span>
                  <div className="w-4 h-4 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                </h1>
                <p className="text-xs font-mono text-indigo-400">@{card.slug}</p>
              </div>

              {/* Bio description */}
              {card.bio && (
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xs font-medium px-2">
                  {card.bio}
                </p>
              )}
            </div>

            {/* Quick Action Bar (Save Contact, Share) */}
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                onClick={handleDownloadVCard}
                className="w-full py-2.5 px-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-900/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              >
                <Download className="w-4 h-4" />
                <span>Enregistrer Contact</span>
              </button>

              <button
                onClick={handleCopyLink}
                className="w-full py-2.5 px-3 bg-[#18181b] hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold rounded-xl border border-slate-700/80 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">Copié !</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-slate-400" />
                    <span>Partager le lien</span>
                  </>
                )}
              </button>
            </div>

            {/* Interactive Links List */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Liens & Réseaux ({activeLinks.length})
                </span>
                {isOwnerStarter && (
                  <span className="text-[10px] text-amber-400/90 font-medium">
                    1 lien public (Starter)
                  </span>
                )}
              </div>

              {activeLinks.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#111111] border border-slate-800/80 text-center text-xs text-slate-500">
                  Aucun lien public actif pour le moment.
                </div>
              ) : (
                activeLinks.map((link) => {
                  const meta = NETWORK_META[link.type] || NETWORK_META.custom;
                  const finalUrl = resolveLinkUrl(link);

                  return (
                    <a
                      key={link.id}
                      href={finalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex items-center justify-between p-3.5 rounded-2xl bg-[#111111] hover:bg-[#18181b] border border-slate-800 hover:border-slate-700 text-white transition-all shadow-md active:scale-[0.99]"
                    >
                      <div className="flex items-center space-x-3.5 min-w-0">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-inner flex-shrink-0 transition-transform group-hover:scale-105"
                          style={{ backgroundColor: meta.color }}
                        >
                          <NetworkIcon type={link.type} className="w-5 h-5" />
                        </div>
                        <div className="text-left truncate">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-white truncate">
                            {link.label}
                          </h4>
                          <p className="text-[11px] text-slate-400 font-mono truncate">
                            {link.value}
                          </p>
                        </div>
                      </div>

                      <div className="w-8 h-8 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:border-slate-700 flex-shrink-0 ml-2">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    </a>
                  );
                })
              )}
            </div>

            {/* Footer QR Card Branding */}
            <div className="pt-6 border-t border-slate-800/60 text-center space-y-2">
              <div className="flex items-center justify-center space-x-1.5 text-slate-400 text-xs">
                <QrCode className="w-3.5 h-3.5 text-indigo-400" />
                <span className="font-semibold text-slate-300">Carte VORTEX QR Officielle</span>
              </div>
              <p className="text-[10px] text-slate-600">
                Propulsé par VORTEX Connect Cloud • Partage de contact sans contact
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

