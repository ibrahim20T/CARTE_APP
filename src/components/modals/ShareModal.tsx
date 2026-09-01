import React, { useState, useEffect } from 'react';
import { UserProfile } from '../../types';
import { generateQrDataUrl } from '../../utils/qrcode';
import { getPublicProfileUrl } from '../../utils/router';
import { X, Copy, Check, Download, QrCode, Share2, Mail, Phone } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ShareModalProps {
  profile: UserProfile;
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ profile, isOpen, onClose }) => {
  const [qrUrl, setQrUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const publicUrl = getPublicProfileUrl(profile.slug || 'alex-rivers');

  useEffect(() => {
    if (isOpen) {
      generateQrDataUrl(publicUrl, {
        color: { dark: profile.themeColor || '#003d9b', light: '#ffffff' },
        width: 320,
      }).then(setQrUrl);
    }
  }, [isOpen, profile, publicUrl]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQr = () => {
    if (!qrUrl) return;
    const a = document.createElement('a');
    a.href = qrUrl;
    a.download = `QR_${profile.firstName}_${profile.lastName}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#111111] text-slate-100 rounded-[2.5rem] p-6 max-w-sm w-full shadow-2xl border border-slate-800 space-y-5 animate-in fade-in zoom-in-95 duration-200 text-center">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 text-left">
          <div>
            <h3 className="text-base font-bold text-white">Partager Ma Carte</h3>
            <p className="text-xs text-slate-400">Scan immédiat sans application requise</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 border border-transparent hover:border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* QR Code Card Display */}
        <div className="bg-[#161618] p-6 rounded-2xl border border-slate-800 flex flex-col items-center space-y-3 shadow-inner">
          <div className="w-48 h-48 bg-white p-2.5 rounded-2xl shadow-xl border border-slate-700 flex items-center justify-center">
            {qrUrl ? (
              <img src={qrUrl} alt="Dynamic QR Code" className="w-full h-full object-contain" />
            ) : (
              <div className="w-full h-full bg-slate-200 animate-pulse rounded-xl" />
            )}
          </div>

          <div className="space-y-0.5">
            <p className="text-sm font-bold text-white">
              {profile.firstName} {profile.lastName}
            </p>
            <p className="text-xs text-slate-400 font-medium">{profile.role} • {profile.company}</p>
          </div>
        </div>

        {/* Share Link Field */}
        <div className="space-y-2">
          <div className="flex items-center space-x-1.5 p-2 bg-[#18181b] rounded-xl border border-slate-800 text-xs">
            <span className="text-slate-400 truncate flex-1 text-left font-mono px-1">
              {publicUrl}
            </span>
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-500 shrink-0 flex items-center gap-1 transition-colors shadow-md shadow-indigo-600/30"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copié' : 'Copier'}</span>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={handleDownloadQr}
            className="py-2.5 bg-[#18181b] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-indigo-400" />
            <span>Télécharger QR</span>
          </button>

          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              `Découvrez ma carte de visite digitale : ${publicUrl}`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-emerald-600/20"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
