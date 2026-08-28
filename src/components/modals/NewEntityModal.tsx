import React, { useState } from 'react';
import { ClientEntity, TeamEntity } from '../../types';
import { X, Plus, UserPlus, Users, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface NewEntityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddClient: (client: ClientEntity) => void;
  onAddTeam: (team: TeamEntity) => void;
}

export const NewEntityModal: React.FC<NewEntityModalProps> = ({
  isOpen,
  onClose,
  onAddClient,
  onAddTeam,
}) => {
  const [tab, setTab] = useState<'client' | 'team'>('client');

  // Client form state
  const [clientName, setClientName] = useState('');
  const [clientCompany, setClientCompany] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPlan, setClientPlan] = useState<ClientEntity['plan']>('PRO');

  // Team form state
  const [teamName, setTeamName] = useState('');
  const [teamDepartment, setTeamDepartment] = useState('');
  const [teamMembers, setTeamMembers] = useState(6);

  if (!isOpen) return null;

  const handleCreateClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName) return;

    const initials = clientName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();

    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(
      today.getMonth() + 1
    ).padStart(2, '0')}/${today.getFullYear()}`;

    const newClient: ClientEntity = {
      id: `client-${Date.now()}`,
      name: clientName,
      initials: initials || 'CL',
      company: clientCompany || 'Entreprise Partenaire',
      email: clientEmail || `${clientName.toLowerCase().replace(/\s+/g, '.')}@nexus.com`,
      plan: clientPlan,
      createdDate: formattedDate,
      status: 'active',
    };

    onAddClient(newClient);
    confetti({ particleCount: 40, spread: 50 });
    onClose();
  };

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName) return;

    const newTeam: TeamEntity = {
      id: `team-${Date.now()}`,
      name: teamName,
      department: teamDepartment || 'Général',
      membersCount: Number(teamMembers) || 5,
      status: 'Active',
      avatars: [
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
      ],
    };

    onAddTeam(newTeam);
    confetti({ particleCount: 40, spread: 50 });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#111111] text-slate-100 rounded-[2.5rem] p-6 max-w-sm w-full shadow-2xl border border-slate-800 space-y-4 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <div>
            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-semibold text-indigo-400 mb-1">
              <Sparkles className="w-3 h-3" /> Bento Manager
            </div>
            <h3 className="text-base font-bold text-white">+ New Entity</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 border border-transparent hover:border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex bg-[#18181b] p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setTab('client')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              tab === 'client' ? 'bg-indigo-600 shadow-md shadow-indigo-600/30 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Nouveau Client</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('team')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              tab === 'team' ? 'bg-indigo-600 shadow-md shadow-indigo-600/30 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Nouvelle Équipe</span>
          </button>
        </div>

        {tab === 'client' ? (
          <form onSubmit={handleCreateClient} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Nom & Prénom</label>
              <input
                type="text"
                required
                placeholder="ex: David Leroy"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Entreprise</label>
              <input
                type="text"
                placeholder="ex: Innovate Corp"
                value={clientCompany}
                onChange={(e) => setClientCompany(e.target.value)}
                className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Email</label>
              <input
                type="email"
                placeholder="david@innovate.com"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Formule / Plan</label>
              <select
                value={clientPlan}
                onChange={(e) => setClientPlan(e.target.value as ClientEntity['plan'])}
                className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl text-xs outline-none focus:border-indigo-500"
              >
                <option value="STARTER">STARTER (Gratuit)</option>
                <option value="PRO">PRO (12€/mois)</option>
                <option value="BUSINESS">BUSINESS (Sur mesure)</option>
              </select>
            </div>

            <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800/80">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 border border-slate-800 text-slate-300 rounded-xl font-semibold hover:bg-slate-800 hover:text-white transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold shadow-md shadow-indigo-600/30 border border-indigo-500 transition-all active:scale-[0.98]"
              >
                Créer le Client
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleCreateTeam} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Nom de l'équipe</label>
              <input
                type="text"
                required
                placeholder="ex: Design Studio"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Département</label>
              <input
                type="text"
                placeholder="ex: Produit & UX"
                value={teamDepartment}
                onChange={(e) => setTeamDepartment(e.target.value)}
                className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Nombre initial de membres</label>
              <input
                type="number"
                min="1"
                max="500"
                value={teamMembers}
                onChange={(e) => setTeamMembers(Number(e.target.value))}
                className="w-full p-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-2 border-t border-slate-800/80">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 border border-slate-800 text-slate-300 rounded-xl font-semibold hover:bg-slate-800 hover:text-white transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold shadow-md shadow-indigo-600/30 border border-indigo-500 transition-all active:scale-[0.98]"
              >
                Créer l'Équipe
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
