import React, { useState } from 'react';
import { ClientEntity, TeamEntity, AppStats, ScreenType } from '../../types';
import {
  Menu,
  Bell,
  Plus,
  MoreVertical,
  Users,
  Search,
  CheckCircle,
  Activity,
  Zap,
  Layers,
  ArrowRight,
  TrendingUp,
  ShieldAlert,
  Trash2,
  Edit,
  Eye,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AdminScreenProps {
  clients: ClientEntity[];
  teams: TeamEntity[];
  stats: AppStats;
  onNavigate: (screen: ScreenType) => void;
  onOpenNewEntity: () => void;
  onDeleteClient: (id: string) => void;
}

export const AdminScreen: React.FC<AdminScreenProps> = ({
  clients,
  teams,
  stats,
  onNavigate,
  onOpenNewEntity,
  onDeleteClient,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [notificationsCount, setNotificationsCount] = useState(3);
  const [showAllClients, setShowAllClients] = useState(false);

  const filteredClients = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.plan.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const displayedClients = showAllClients ? filteredClients : filteredClients.slice(0, 3);

  // Helper for plan badge styling matching Bento theme
  const renderPlanBadge = (plan: ClientEntity['plan']) => {
    switch (plan) {
      case 'STARTER':
        return (
          <span className="text-[10px] font-bold text-slate-300 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded-full uppercase tracking-wider">
            STARTER
          </span>
        );
      case 'PRO':
        return (
          <span className="text-[10px] font-bold text-indigo-300 bg-indigo-500/20 border border-indigo-500/30 px-2 py-0.5 rounded-full uppercase tracking-wider">
            PRO
          </span>
        );
      case 'BUSINESS':
        return (
          <span className="text-[10px] font-bold text-sky-300 bg-sky-500/20 border border-sky-500/30 px-2 py-0.5 rounded-full uppercase tracking-wider">
            BUSINESS
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 pb-12">
      {/* Top Header: Hamburger, Admin Dashboard, Bell, User */}
      <header className="bg-[#0a0a0a]/90 backdrop-blur-md px-5 py-3.5 border-b border-slate-800/80 flex items-center justify-between sticky top-0 z-20 shadow-xl">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => onNavigate('dashboard')}
            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-800/80 transition-colors"
          >
            <Menu className="w-5 h-5 text-indigo-400" />
          </button>
          <h1 className="font-bold text-white text-lg sm:text-xl tracking-tight">Admin Console Bento</h1>
        </div>

        <div className="flex items-center space-x-3">
          {/* Bell Notifications */}
          <button
            onClick={() => {
              setNotificationsCount(0);
              alert('3 nouvelles demandes de cartes reçues aujourd’hui.');
            }}
            className="relative p-2 text-slate-300 hover:text-white rounded-xl bg-[#141416] border border-slate-800 hover:bg-slate-800 transition-colors"
          >
            <Bell className="w-5 h-5" />
            {notificationsCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-indigo-500 rounded-full border-2 border-[#111111]" />
            )}
          </button>

          {/* User Profile Avatar in Circle */}
          <button
            onClick={() => onNavigate('public_profile')}
            className="w-8 h-8 rounded-full overflow-hidden border border-indigo-500/50 bg-indigo-950 flex items-center justify-center text-xs font-bold text-indigo-300"
          >
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150"
              alt="Admin avatar"
              className="w-full h-full object-cover"
            />
          </button>
        </div>
      </header>

      {/* Main Content Area Bento Grid */}
      <main className="max-w-xl mx-auto w-full px-4 py-6 space-y-6">
        {/* OVERVIEW INTRO HEADER */}
        <section className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400">
            <Layers className="w-3.5 h-3.5" /> Vue d'ensemble Administration
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">Overview</h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Manage your clients and business teams from one central location.
          </p>
        </section>

        {/* PRIMARY ACTION: + New Entity Button */}
        <div>
          <button
            onClick={onOpenNewEntity}
            id="admin-new-entity-btn"
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-2xl shadow-lg shadow-indigo-600/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 border border-indigo-500"
          >
            <Plus className="w-4 h-4" />
            <span>+ New Entity</span>
          </button>
        </div>

        {/* SECTION 1: GESTION DES CLIENTS (Bento Card) */}
        <section className="bg-[#111111] rounded-[2rem] p-6 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Users className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-white text-base">Gestion des Clients</h3>
            </div>
            <button
              onClick={() => setShowAllClients(!showAllClients)}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300"
            >
              {showAllClients ? 'Show Less' : 'View All'}
            </button>
          </div>

          {/* Search bar inside if list is large */}
          {showAllClients && (
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Rechercher un client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
              />
            </div>
          )}

          {/* Clients List */}
          <div className="space-y-4">
            {displayedClients.map((client) => (
              <div
                key={client.id}
                className="flex items-center justify-between pb-3 border-b border-slate-800/60 last:border-0 last:pb-0"
              >
                <div className="flex items-start space-x-3">
                  {/* Initials Circle */}
                  <div className="w-10 h-10 rounded-2xl bg-[#18181b] border border-slate-800 text-slate-300 font-bold text-xs flex items-center justify-center shrink-0">
                    {client.initials}
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs font-bold text-white leading-none">{client.name}</p>
                    <div className="pt-0.5">{renderPlanBadge(client.plan)}</div>
                    <p className="text-[11px] text-slate-500">Created: {client.createdDate}</p>
                  </div>
                </div>

                {/* 3 Dots Menu Button */}
                <div className="relative">
                  <button
                    onClick={() => setActiveMenuId(activeMenuId === client.id ? null : client.id)}
                    className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {/* Dropdown Menu */}
                  {activeMenuId === client.id && (
                    <div className="absolute right-0 top-8 z-30 w-36 bg-[#161618] rounded-xl shadow-2xl border border-slate-800 py-1 text-xs text-slate-200 animate-in fade-in zoom-in-95 duration-150">
                      <button
                        onClick={() => {
                          setActiveMenuId(null);
                          onNavigate('public_profile');
                        }}
                        className="w-full px-3 py-1.5 text-left hover:bg-slate-800 hover:text-white flex items-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Voir carte</span>
                      </button>
                      <button
                        onClick={() => {
                          setActiveMenuId(null);
                          onDeleteClient(client.id);
                        }}
                        className="w-full px-3 py-1.5 text-left hover:bg-red-500/10 text-red-400 flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Supprimer</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: ADMINISTRATION ÉQUIPES (Bento Card) */}
        <section className="bg-[#111111] rounded-[2rem] p-6 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center space-x-2.5 border-b border-slate-800/80 pb-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">
              ⚙️
            </div>
            <h3 className="font-bold text-white text-base">Administration Équipes</h3>
          </div>

          <div className="space-y-3">
            {teams.map((team) => (
              <div
                key={team.id}
                className="bg-[#161618] rounded-2xl p-4 border border-slate-800 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white">{team.name}</h4>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Users className="w-3 h-3 text-slate-500" />
                      <span>{team.membersCount} members</span>
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
                    {team.status}
                  </span>
                </div>

                {/* Stacked Member Avatars */}
                <div className="flex items-center -space-x-2 pt-1">
                  {team.avatars.map((av, idx) => (
                    <div
                      key={idx}
                      className="w-7 h-7 rounded-full border-2 border-[#161618] overflow-hidden bg-slate-800 shadow-xs"
                    >
                      <img src={av} alt="Member" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  <div className="w-7 h-7 rounded-full border-2 border-[#161618] bg-slate-800 text-slate-300 font-semibold text-[9px] flex items-center justify-center shadow-xs">
                    +{team.membersCount - team.avatars.length}
                  </div>
                </div>
              </div>
            ))}

            {/* + Add Team Outline Button */}
            <button
              onClick={onOpenNewEntity}
              id="admin-add-team-btn"
              className="w-full py-3 bg-[#18181b] hover:bg-slate-800 border border-dashed border-slate-700 rounded-xl text-xs font-semibold text-slate-300 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4 text-indigo-400" />
              <span>+ Add Team</span>
            </button>
          </div>
        </section>

        {/* SECTION 3: 4 KPI CARDS BENTO GRID */}
        <section className="grid grid-cols-2 gap-3.5 pt-2">
          {/* Card 1: 124 TOTAL CLIENTS */}
          <div className="bg-[#111111] rounded-[2rem] p-5 border border-slate-800 shadow-xl text-center space-y-1">
            <h4 className="text-3xl sm:text-4xl font-extrabold text-indigo-400 tracking-tight">
              {stats.totalClients}
            </h4>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              TOTAL CLIENTS
            </p>
          </div>

          {/* Card 2: 12 ACTIVE TEAMS */}
          <div className="bg-[#111111] rounded-[2rem] p-5 border border-slate-800 shadow-xl text-center space-y-1">
            <h4 className="text-3xl sm:text-4xl font-extrabold text-indigo-400 tracking-tight">
              {stats.activeTeams}
            </h4>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              ACTIVE TEAMS
            </p>
          </div>

          {/* Card 3: 8k+ SCANS TODAY */}
          <div className="bg-[#111111] rounded-[2rem] p-5 border border-slate-800 shadow-xl text-center space-y-1">
            <h4 className="text-3xl sm:text-4xl font-extrabold text-sky-400 tracking-tight">
              {stats.scansToday}
            </h4>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              SCANS TODAY
            </p>
          </div>

          {/* Card 4: 99% UPTIME */}
          <div className="bg-[#111111] rounded-[2rem] p-5 border border-slate-800 shadow-xl text-center space-y-1">
            <h4 className="text-3xl sm:text-4xl font-extrabold text-emerald-400 tracking-tight">
              {stats.uptime}
            </h4>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              UPTIME
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};
