import React, { useState } from 'react';
import { User, Card, CardLink, Scan, ScreenType, PlanType } from '../../types';
import {
  Shield,
  Users,
  Search,
  Plus,
  ArrowRight,
  TrendingUp,
  ExternalLink,
  Calendar,
  CreditCard,
  Building,
  Mail,
  MoreVertical,
  Trash2,
  Edit,
  LogIn,
  CheckCircle2,
  X,
  Filter,
  BarChart3,
  QrCode,
  Sparkles,
  ArrowUpDown,
  Zap,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AdminScreenProps {
  currentUser: User;
  users: User[];
  cards: Card[];
  links: CardLink[];
  scans: Scan[];
  onNavigate: (screen: ScreenType) => void;
  onUpdateUser: (updatedUser: User) => void;
  onAddClient: (newClient: {
    name: string;
    email: string;
    company: string;
    plan: PlanType;
    slug: string;
    password?: string;
  }) => void;
  onDeleteClient: (userId: string) => void;
  onImpersonateUser: (user: User) => void;
  onViewCard: (slug: string) => void;
  onLogout: () => void;
}

export const AdminScreen: React.FC<AdminScreenProps> = ({
  currentUser,
  users,
  cards,
  links,
  scans,
  onNavigate,
  onUpdateUser,
  onAddClient,
  onDeleteClient,
  onImpersonateUser,
  onViewCard,
  onLogout,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlanFilter, setSelectedPlanFilter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'name-asc' | 'scans-desc'>('date-desc');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  // New Client Form State
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newPlan, setNewPlan] = useState<PlanType>('PRO');
  const [newSlug, setNewSlug] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  // Filter only clients (exclude admin from standard client table, or show all with tag)
  const clientUsers = users.filter((u) => u.role === 'client');

  // Filter and search
  const filteredUsers = clientUsers.filter((user) => {
    const matchesSearch =
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (user.company && user.company.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (user.plan && user.plan.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesPlan =
      selectedPlanFilter === 'ALL' || (user.plan || 'STARTER') === selectedPlanFilter;

    return matchesSearch && matchesPlan;
  });

  // Sorting
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortBy === 'date-desc') {
      const dateA = new Date(a.createdAt || 0).getTime();
      const dateB = new Date(b.createdAt || 0).getTime();
      return dateB - dateA;
    }
    if (sortBy === 'date-asc') {
      const dateA = new Date(a.createdAt || 0).getTime();
      const dateB = new Date(b.createdAt || 0).getTime();
      return dateA - dateB;
    }
    if (sortBy === 'name-asc') {
      return (a.name || '').localeCompare(b.name || '');
    }
    if (sortBy === 'scans-desc') {
      const cardA = cards.find((c) => c.userId === a.id);
      const cardB = cards.find((c) => c.userId === b.id);
      const scansA = cardA ? scans.filter((s) => s.card_id === cardA.id).length : 0;
      const scansB = cardB ? scans.filter((s) => s.card_id === cardB.id).length : 0;
      return scansB - scansA;
    }
    return 0;
  });

  // Calculate Plan breakdown counts
  const planCounts = {
    STARTER: clientUsers.filter((u) => (u.plan || 'STARTER') === 'STARTER').length,
    PRO: clientUsers.filter((u) => u.plan === 'PRO').length,
    BUSINESS: clientUsers.filter((u) => u.plan === 'BUSINESS').length,
    ENTERPRISE: clientUsers.filter((u) => u.plan === 'ENTERPRISE').length,
  };

  // Helper format creation date in French
  const formatCreationDate = (dateStr?: string) => {
    if (!dateStr) return 'Date inconnue';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date);
  };

  // Helper relative time
  const getRelativeTime = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Aujourd'hui";
    if (diffDays === 1) return 'Hier';
    if (diffDays < 30) return `Il y a ${diffDays} j`;
    const diffMonths = Math.floor(diffDays / 30);
    if (diffMonths < 12) return `Il y a ${diffMonths} mois`;
    return `Il y a ${Math.floor(diffMonths / 12)} an(s)`;
  };

  // Render Plan Badge with custom styling
  const renderPlanBadge = (plan?: PlanType, isInteractive = false, userObj?: User) => {
    const p = plan || 'STARTER';
    let badgeClass = '';
    let dotClass = '';
    let label: string = p;

    switch (p) {
      case 'STARTER':
        badgeClass = 'bg-slate-800 text-slate-300 border-slate-700';
        dotClass = 'bg-slate-400';
        label = 'STARTER (Gratuit)';
        break;
      case 'PRO':
        badgeClass = 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30';
        dotClass = 'bg-indigo-400';
        label = 'PRO (29€/m)';
        break;
      case 'BUSINESS':
        badgeClass = 'bg-purple-500/15 text-purple-300 border-purple-500/30';
        dotClass = 'bg-purple-400';
        label = 'BUSINESS (99€/m)';
        break;
      case 'ENTERPRISE':
        badgeClass = 'bg-amber-500/15 text-amber-300 border-amber-500/30';
        dotClass = 'bg-amber-400';
        label = 'ENTERPRISE';
        break;
    }

    return (
      <div className="inline-flex items-center gap-1.5">
        <span
          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase border flex items-center gap-1.5 ${badgeClass}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
          <span>{label}</span>
        </span>
      </div>
    );
  };

  // Submit new client
  const handleCreateClientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!newName.trim()) {
      setFormError('Veuillez renseigner le nom du client.');
      return;
    }
    if (!newEmail.trim() || !newEmail.includes('@')) {
      setFormError('Veuillez entrer une adresse email valide.');
      return;
    }

    // Auto slug if empty
    let calculatedSlug = newSlug.trim();
    if (!calculatedSlug) {
      calculatedSlug = newName
        .toLowerCase()
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
    }

    onAddClient({
      name: newName.trim(),
      email: newEmail.trim(),
      company: newCompany.trim() || 'Indépendant',
      plan: newPlan,
      slug: calculatedSlug,
    });

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
    });

    setIsAddModalOpen(false);
    setNewName('');
    setNewEmail('');
    setNewCompany('');
    setNewSlug('');
    setNewPlan('PRO');
  };

  // Update Plan inline for a user
  const handleQuickPlanChange = (user: User, plan: PlanType) => {
    const nextFormule = (plan.toLowerCase() === 'enterprise' ? 'business' : plan.toLowerCase()) as 'starter' | 'pro' | 'business';
    onUpdateUser({
      ...user,
      plan,
      formule: nextFormule,
    });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 pb-16">
      {/* Top Banner / Breadcrumb */}
      <div className="bg-[#0a0a0d] border-b border-slate-800/80 px-4 sm:px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-600/30 flex items-center justify-center text-white border border-indigo-400/40">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-white text-lg sm:text-xl tracking-tight">
                  Dashboard Administrateur
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold uppercase tracking-wider">
                  Rôle Admin
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Supervision des clients, formules tarifaires et gestion des cartes QR
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Direct Switch to Client Dashboard */}
            <button
              onClick={() => onNavigate('dashboard')}
              id="admin-client-view-btn"
              className="px-3.5 py-2 rounded-xl bg-[#141416] hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>Vue Client</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* + Add Client Button */}
            <button
              onClick={() => setIsAddModalOpen(true)}
              id="admin-add-client-btn"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-1.5 border border-indigo-500 active:scale-[0.98]"
            >
              <Plus className="w-4 h-4" />
              <span>+ Nouveau Client</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* SECTION 1: BENTO KPI METRICS */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* KPI 1: TOTAL CLIENTS */}
          <div className="bg-[#111111] rounded-[1.75rem] p-5 border border-slate-800 shadow-xl space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span className="font-semibold flex items-center gap-1.5">
                <Users className="w-4 h-4 text-indigo-400" />
                Clients Inscrits
              </span>
              <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 text-[10px] font-bold">
                Total
              </span>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {clientUsers.length}
              </span>
              <span className="text-xs text-slate-400">comptes</span>
            </div>
            <p className="text-[11px] text-slate-500">
              {clientUsers.filter((u) => u.status !== 'inactive').length} actifs • 0 suspendu
            </p>
          </div>

          {/* KPI 2: FORMULES PRO & BUSINESS */}
          <div className="bg-[#111111] rounded-[1.75rem] p-5 border border-slate-800 shadow-xl space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span className="font-semibold flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-purple-400" />
                Formules Payantes
              </span>
              <span className="px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 text-[10px] font-bold">
                Pro & Biz
              </span>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-purple-400 tracking-tight">
                {planCounts.PRO + planCounts.BUSINESS + planCounts.ENTERPRISE}
              </span>
              <span className="text-xs text-slate-400">
                / {clientUsers.length} clients
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
              <span className="text-indigo-400">{planCounts.PRO} Pro</span>
              <span>•</span>
              <span className="text-purple-400">{planCounts.BUSINESS} Business</span>
            </div>
          </div>

          {/* KPI 3: FORMULES STARTER */}
          <div className="bg-[#111111] rounded-[1.75rem] p-5 border border-slate-800 shadow-xl space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span className="font-semibold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-sky-400" />
                Formules Starter
              </span>
              <span className="px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-300 text-[10px] font-bold">
                Gratuit
              </span>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-sky-400 tracking-tight">
                {planCounts.STARTER}
              </span>
              <span className="text-xs text-slate-400">comptes</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Formules d'initiation sans abonnement
            </p>
          </div>

          {/* KPI 4: TOTAL SCANS GLOBAL */}
          <div className="bg-[#111111] rounded-[1.75rem] p-5 border border-slate-800 shadow-xl space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span className="font-semibold flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-emerald-400" />
                Scans Plateforme
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 text-[10px] font-bold">
                Global
              </span>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl sm:text-4xl font-extrabold text-emerald-400 tracking-tight">
                {scans.length}
              </span>
              <span className="text-xs text-slate-400">scans cumulés</span>
            </div>
            <p className="text-[11px] text-slate-500 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-emerald-400" />
              <span>Tracking temps réel actif</span>
            </p>
          </div>
        </section>

        {/* SECTION 2: FILTERS & SEARCH TOOLBAR */}
        <section className="bg-[#111111] rounded-2xl p-4 border border-slate-800 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher par nom, email, entreprise ou formule..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl placeholder:text-slate-500 text-xs outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Plan Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none text-xs">
            <span className="text-slate-500 text-[11px] font-semibold mr-1 flex items-center gap-1 shrink-0">
              <Filter className="w-3 h-3" /> Formule:
            </span>
            {(['ALL', 'STARTER', 'PRO', 'BUSINESS', 'ENTERPRISE'] as const).map((p) => {
              const count = p === 'ALL' ? clientUsers.length : planCounts[p];
              const isSelected = selectedPlanFilter === p;
              return (
                <button
                  key={p}
                  onClick={() => setSelectedPlanFilter(p)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs shrink-0 transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'bg-[#18181b] text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  <span>{p === 'ALL' ? 'Toutes' : p}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected ? 'bg-indigo-800 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#18181b] border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-2 outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="date-desc">Date de création (Récent → Ancien)</option>
              <option value="date-asc">Date de création (Ancien → Récent)</option>
              <option value="name-asc">Nom (A → Z)</option>
              <option value="scans-desc">Scans (Plus élevé)</option>
            </select>
          </div>
        </section>

        {/* SECTION 3: LISTE BENTO DES CLIENTS */}
        <section className="bg-[#111111] rounded-[2rem] p-5 sm:p-6 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-bold text-white text-base">
                  Liste des Clients & Formules Tarifaires
                </h2>
                <p className="text-xs text-slate-400">
                  {sortedUsers.length} client{sortedUsers.length > 1 ? 's' : ''} affiché{sortedUsers.length > 1 ? 's' : ''}
                </p>
              </div>
            </div>

            <span className="text-xs font-mono text-slate-500">
              table: users (role: client)
            </span>
          </div>

          {sortedUsers.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Users className="w-12 h-12 text-slate-600 mx-auto" />
              <p className="text-slate-400 text-sm font-semibold">Aucun client trouvé</p>
              <p className="text-slate-500 text-xs">
                Modifiez vos critères de recherche ou ajoutez un nouveau client.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedPlanFilter('ALL');
                }}
                className="px-4 py-2 bg-[#18181b] hover:bg-slate-800 text-xs font-semibold text-indigo-400 rounded-xl border border-slate-800 transition-colors inline-block"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-800/60">
              {sortedUsers.map((client) => {
                const card = cards.find((c) => c.userId === client.id);
                const clientScans = card ? scans.filter((s) => s.card_id === card.id) : [];
                const clientLinks = card ? links.filter((l) => l.cardId === card.id) : [];

                return (
                  <div
                    key={client.id}
                    className="py-4.5 first:pt-2 last:pb-2 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:bg-[#161618]/50 p-3 rounded-2xl transition-all"
                  >
                    {/* Left: Client Identity & Avatar */}
                    <div className="flex items-start space-x-3.5 min-w-[240px]">
                      {client.avatarUrl ? (
                        <img
                          src={client.avatarUrl}
                          alt={client.name}
                          className="w-12 h-12 rounded-2xl object-cover border border-slate-700 shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-950 to-slate-900 border border-indigo-500/30 text-indigo-300 font-extrabold text-sm flex items-center justify-center shrink-0">
                          {client.name
                            ? client.name
                                .split(' ')
                                .map((n) => n[0])
                                .join('')
                                .toUpperCase()
                                .slice(0, 2)
                            : 'CL'}
                        </div>
                      )}

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                            {client.name || 'Client sans nom'}
                          </h3>
                          <span
                            className={`w-2 h-2 rounded-full ${
                              client.status === 'inactive' ? 'bg-rose-500' : 'bg-emerald-400'
                            }`}
                            title={client.status === 'inactive' ? 'Inactif' : 'Actif'}
                          />
                        </div>

                        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                          <Mail className="w-3 h-3 text-slate-500 shrink-0" />
                          <span className="font-mono text-[11px] text-slate-300">
                            {client.email}
                          </span>
                        </div>

                        {client.company && (
                          <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                            <Building className="w-3 h-3 text-slate-600 shrink-0" />
                            <span>{client.company}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Middle Column: Formule Tarifaire & Date de Création */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-6 items-center">
                      {/* 1. Formule Tarifaire (Interactive dropdown) */}
                      <div className="space-y-1">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block">
                          Formule Tarifaire
                        </span>
                        <div className="relative">
                          <select
                            value={client.plan || 'STARTER'}
                            onChange={(e) => handleQuickPlanChange(client, e.target.value as PlanType)}
                            className="text-xs font-bold bg-[#18181b] border border-slate-800 text-indigo-300 rounded-xl px-2.5 py-1 outline-none focus:border-indigo-500 cursor-pointer hover:bg-slate-800 transition-colors"
                          >
                            <option value="STARTER">STARTER (Gratuit)</option>
                            <option value="PRO">PRO (29€/mois)</option>
                            <option value="BUSINESS">BUSINESS (99€/mois)</option>
                            <option value="ENTERPRISE">ENTERPRISE</option>
                          </select>
                        </div>
                      </div>

                      {/* 2. Date de Création */}
                      <div className="space-y-1">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block">
                          Date de Création
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-slate-200">
                          <Calendar className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                          <span className="font-medium">
                            {formatCreationDate(client.createdAt)}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-500 block">
                          {getRelativeTime(client.createdAt)}
                        </span>
                      </div>

                      {/* 3. Carte & Scans */}
                      <div className="space-y-1 col-span-2 sm:col-span-1">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block">
                          Carte & Scans
                        </span>
                        {card ? (
                          <div className="space-y-0.5">
                            <button
                              onClick={() => onViewCard(card.slug)}
                              className="text-xs text-indigo-400 hover:text-indigo-300 font-mono font-bold flex items-center gap-1 hover:underline"
                            >
                              <span>/u/{card.slug}</span>
                              <ExternalLink className="w-3 h-3" />
                            </button>
                            <span className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                              <span className="font-bold text-white">{clientScans.length}</span> scans •{' '}
                              <span>{clientLinks.length} liens</span>
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-500 italic">Aucune carte</span>
                        )}
                      </div>
                    </div>

                    {/* Right: Actions (Se connecter / Impersonate, Voir, Edit, Delete) */}
                    <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                      {/* Impersonate Button (Log in as this client) */}
                      <button
                        onClick={() => {
                          onImpersonateUser(client);
                        }}
                        title="Se connecter en tant que ce client pour voir son dashboard"
                        className="px-3 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
                      >
                        <LogIn className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Se connecter</span>
                      </button>

                      {/* View Card */}
                      {card && (
                        <button
                          onClick={() => onViewCard(card.slug)}
                          title="Voir la page publique du client"
                          className="p-2 rounded-xl bg-[#18181b] hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
                        >
                          <QrCode className="w-4 h-4 text-indigo-400" />
                        </button>
                      )}

                      {/* Edit Modal */}
                      <button
                        onClick={() => setEditingUser(client)}
                        title="Modifier les informations ou formule"
                        className="p-2 rounded-xl bg-[#18181b] hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => {
                          if (
                            window.confirm(
                              `Êtes-vous sûr de vouloir supprimer le client ${client.name} (${client.email}) ?`
                            )
                          ) {
                            onDeleteClient(client.id);
                          }
                        }}
                        title="Supprimer ce client"
                        className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* MODAL 1: AJOUTER UN NOUVEAU CLIENT */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111111] rounded-[2rem] p-6 sm:p-7 border border-slate-800 shadow-2xl max-w-md w-full space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                  <Plus className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-white text-base">Ajouter un Nouveau Client</h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {formError}
              </div>
            )}

            <form onSubmit={handleCreateClientSubmit} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Nom Complet du Client</label>
                <input
                  type="text"
                  required
                  placeholder="ex: Sophie Valette"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Adresse Email</label>
                <input
                  type="email"
                  required
                  placeholder="sophie@entreprise.com"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Entreprise / Société</label>
                <input
                  type="text"
                  placeholder="ex: Valette Studio"
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
                />
              </div>

              {/* Formule Tarifaire Selector */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Formule Tarifaire (Plan)</label>
                <select
                  value={newPlan}
                  onChange={(e) => setNewPlan(e.target.value as PlanType)}
                  className="w-full px-3.5 py-2.5 bg-[#18181b] border border-slate-800 text-indigo-300 font-bold rounded-xl outline-none focus:border-indigo-500"
                >
                  <option value="STARTER">STARTER (Gratuit)</option>
                  <option value="PRO">PRO (29€ / mois)</option>
                  <option value="BUSINESS">BUSINESS (99€ / mois)</option>
                  <option value="ENTERPRISE">ENTERPRISE (Sur mesure)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-300">
                  Slug de la carte (/u/[slug])
                </label>
                <input
                  type="text"
                  placeholder="Optionnel (ex: sophie-valette)"
                  value={newSlug}
                  onChange={(e) => setNewSlug(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl font-mono text-xs outline-none focus:border-indigo-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-[#18181b] hover:bg-slate-800 text-slate-400 text-xs font-semibold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Enregistrer le client</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: MODIFIER CLIENT & FORMULE TARIFAIRE */}
      {editingUser && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111111] rounded-[2rem] p-6 sm:p-7 border border-slate-800 shadow-2xl max-w-md w-full space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                  <Edit className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-white text-base">Modifier le Client</h3>
              </div>
              <button
                onClick={() => setEditingUser(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const nextPlan = editingUser.plan || 'STARTER';
                const nextFormule = (nextPlan.toLowerCase() === 'enterprise' ? 'business' : nextPlan.toLowerCase()) as 'starter' | 'pro' | 'business';
                onUpdateUser({
                  ...editingUser,
                  formule: nextFormule,
                });
                setEditingUser(null);
              }}
              className="space-y-3.5 text-xs"
            >
              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Nom Complet</label>
                <input
                  type="text"
                  required
                  value={editingUser.name || ''}
                  onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Adresse Email</label>
                <input
                  type="email"
                  required
                  value={editingUser.email}
                  onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Entreprise</label>
                <input
                  type="text"
                  value={editingUser.company || ''}
                  onChange={(e) => setEditingUser({ ...editingUser, company: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#18181b] border border-slate-800 text-white rounded-xl outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Formule Tarifaire (Plan)</label>
                <select
                  value={editingUser.plan || 'STARTER'}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, plan: e.target.value as PlanType })
                  }
                  className="w-full px-3.5 py-2.5 bg-[#18181b] border border-slate-800 text-indigo-300 font-bold rounded-xl outline-none focus:border-indigo-500"
                >
                  <option value="STARTER">STARTER (Gratuit)</option>
                  <option value="PRO">PRO (29€ / mois)</option>
                  <option value="BUSINESS">BUSINESS (99€ / mois)</option>
                  <option value="ENTERPRISE">ENTERPRISE (Sur mesure)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-300">Statut du Compte</label>
                <select
                  value={editingUser.status || 'active'}
                  onChange={(e) =>
                    setEditingUser({ ...editingUser, status: e.target.value as any })
                  }
                  className="w-full px-3.5 py-2.5 bg-[#18181b] border border-slate-800 text-slate-200 rounded-xl outline-none focus:border-indigo-500"
                >
                  <option value="active">Actif</option>
                  <option value="inactive">Inactif / Suspendu</option>
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2.5 rounded-xl bg-[#18181b] hover:bg-slate-800 text-slate-400 text-xs font-semibold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Enregistrer les modifications</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
