import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { X, Save, Image, Palette, User, Building, Phone, Mail, Globe, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CardEditorModalProps {
  profile: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: UserProfile) => void;
}

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
];

const COLOR_PRESETS = ['#0052cc', '#003d9b', '#059669', '#111827', '#7c3aed', '#dc2626', '#d97706'];

export const CardEditorModal: React.FC<CardEditorModalProps> = ({
  profile,
  isOpen,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<UserProfile>({ ...profile });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    confetti({ particleCount: 50, spread: 60 });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#111111] text-slate-100 rounded-[2.5rem] p-6 sm:p-7 max-w-lg w-full shadow-2xl border border-slate-800 my-8 space-y-5 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3.5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-semibold text-indigo-400 mb-1">
              <Sparkles className="w-3 h-3" /> Éditeur Studio Bento
            </div>
            <h3 className="text-lg font-bold text-white">Personnaliser votre Carte</h3>
            <p className="text-xs text-slate-400">Mise à jour en temps réel sur la carte physique & mobile</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 border border-transparent hover:border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Avatar Selector */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Image className="w-3.5 h-3.5 text-indigo-400" />
              <span>Photo de Profil</span>
            </label>
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-indigo-500 shadow-md shadow-indigo-600/20 shrink-0 bg-slate-900">
                <img src={formData.avatarUrl} alt="Preview" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 space-y-1.5">
                <input
                  type="url"
                  value={formData.avatarUrl}
                  onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
                  placeholder="URL d'image directe (Unsplash, etc.)"
                  className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl text-xs outline-none focus:border-indigo-500"
                />
                <div className="flex items-center space-x-1.5 pt-1">
                  {AVATAR_PRESETS.map((url, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setFormData({ ...formData, avatarUrl: url })}
                      className="w-7 h-7 rounded-xl overflow-hidden border border-slate-700 hover:scale-110 hover:border-indigo-400 transition-transform"
                    >
                      <img src={url} alt="preset" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Color theme */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-indigo-400" />
              <span>Couleur de Thème</span>
            </label>
            <div className="flex items-center space-x-2.5">
              {COLOR_PRESETS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setFormData({ ...formData, themeColor: color })}
                  className={`w-7 h-7 rounded-xl border-2 transition-transform ${
                    formData.themeColor === color ? 'scale-125 border-white shadow-lg shadow-indigo-500/30' : 'border-slate-800'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Name & Surname */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Prénom</label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Nom</label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Role & Company */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Fonction / Titre</label>
              <input
                type="text"
                required
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Entreprise</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Téléphone</label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Website & Bio */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Site Web</label>
            <input
              type="text"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Courte Bio</label>
            <textarea
              rows={2}
              value={formData.bio || ''}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Décrivez votre expertise ou proposition de valeur..."
              className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-2 pt-3 border-t border-slate-800/80">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 border border-slate-800 text-slate-300 font-semibold rounded-xl hover:bg-slate-800 hover:text-white transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-600/30 border border-indigo-500 transition-all active:scale-[0.98]"
            >
              <Save className="w-4 h-4" />
              <span>Enregistrer la Carte</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
