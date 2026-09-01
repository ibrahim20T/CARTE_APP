import React, { useState, useEffect } from 'react';
import { User, Card, CardLink, Scan, ScreenType, PlanType, FormuleType } from './types';
import { INITIAL_USERS, INITIAL_CARDS, INITIAL_LINKS, INITIAL_SCANS } from './data/initialData';
import { parseRoute, syncBrowserUrl } from './utils/router';
import { TopHeader } from './components/TopHeader';
import { AuthScreen } from './components/screens/AuthScreen';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { PublicProfileScreen } from './components/screens/PublicProfileScreen';
import { AdminScreen } from './components/screens/AdminScreen';
import { LandingScreen } from './components/screens/LandingScreen';
import { PricingScreen } from './components/screens/PricingScreen';
import {
  subscribeCards,
  subscribeLinks,
  subscribeUsers,
  subscribeScans,
  saveCardToFirestore,
  deleteCardFromFirestore,
  saveLinkToFirestore,
  saveMultipleLinksToFirestore,
  deleteLinkFromFirestore,
  saveUserToFirestore,
  recordScanToFirestore,
  seedInitialDataIfEmpty,
} from './services/firestoreService';

export default function App() {
  // 0. Parse initial URL Route
  const initialRoute = parseRoute();

  // 1. Live Firestore Collections State (with safe in-memory initial fallback while connecting)
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [cards, setCards] = useState<Card[]>(INITIAL_CARDS);
  const [links, setLinks] = useState<CardLink[]>(INITIAL_LINKS);
  const [scans, setScans] = useState<Scan[]>(INITIAL_SCANS);
  const [isFirestoreLoading, setIsFirestoreLoading] = useState<boolean>(true);

  // 2. Active Screen (Derived from URL or defaults)
  const [currentScreen, setCurrentScreen] = useState<ScreenType>(initialRoute.screen);

  // 3. Currently viewed public slug (Derived from URL /u/[slug] or defaults)
  const [currentSlug, setCurrentSlug] = useState<string>(initialRoute.slug || 'ibrah-benzs');

  // 4. Currently Logged In User (Session persistence in localStorage)
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('vortex_current_user');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          return null;
        }
      }
    }
    return INITIAL_USERS[1]; // Default to Ibrahim (user-ibra) for quick testing if no session
  });

  // 5. Mobile Simulator Frame
  const [isMobileFrame, setIsMobileFrame] = useState(false);

  // Seed initial data once if Firestore is empty, and subscribe to live Firestore collections
  useEffect(() => {
    let unsubCards: (() => void) | undefined;
    let unsubLinks: (() => void) | undefined;
    let unsubUsers: (() => void) | undefined;
    let unsubScans: (() => void) | undefined;

    async function initFirestore() {
      try {
        await seedInitialDataIfEmpty();

        unsubCards = subscribeCards((liveCards) => {
          if (liveCards.length > 0) {
            setCards(liveCards);
          }
          setIsFirestoreLoading(false);
        });

        unsubLinks = subscribeLinks((liveLinks) => {
          if (liveLinks.length > 0) {
            setLinks(liveLinks);
          }
        });

        unsubUsers = subscribeUsers((liveUsers) => {
          if (liveUsers.length > 0) {
            setUsers(liveUsers);
          }
        });

        unsubScans = subscribeScans((liveScans) => {
          setScans(liveScans);
        });
      } catch (err) {
        console.error('[Firestore] Initialization error:', err);
        setIsFirestoreLoading(false);
      }
    }

    initFirestore();

    return () => {
      if (unsubCards) unsubCards();
      if (unsubLinks) unsubLinks();
      if (unsubUsers) unsubUsers();
      if (unsubScans) unsubScans();
    };
  }, []);

  // Listen to browser Back/Forward (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const route = parseRoute();
      setCurrentScreen(route.screen);
      if (route.slug) {
        setCurrentSlug(route.slug);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Persist logged in user session for UI convenience
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('vortex_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('vortex_current_user');
    }
  }, [currentUser]);

  // Central Navigation function that keeps browser URL synchronized
  const handleNavigate = (screen: ScreenType) => {
    setCurrentScreen(screen);
    syncBrowserUrl(screen, screen === 'public_profile' ? currentSlug : undefined);
  };

  const handleSelectSlug = (slug: string) => {
    const cleanSlug = slug.trim().toLowerCase();
    setCurrentSlug(cleanSlug);
    setCurrentScreen('public_profile');
    syncBrowserUrl('public_profile', cleanSlug);
  };

  const handleViewPublicProfile = (slug: string) => {
    const cleanSlug = slug.trim().toLowerCase();
    setCurrentSlug(cleanSlug);
    setCurrentScreen('public_profile');
    syncBrowserUrl('public_profile', cleanSlug);
  };

  // Record a new scan entry in Firestore when a public card is loaded
  const handleRecordScan = (cardId: string) => {
    recordScanToFirestore(cardId).catch((err) => {
      console.error('[Firestore] Error recording scan:', err);
    });
  };

  // Find card associated with current user
  const userCard = currentUser
    ? cards.find((c) => c.userId === currentUser.id) || cards[0]
    : cards[0];

  // Auth: Login handler
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    const foundCard = cards.find((c) => c.userId === user.id);
    if (foundCard) {
      setCurrentSlug(foundCard.slug);
    }
    if (user.role === 'admin') {
      handleNavigate('admin');
    } else {
      handleNavigate('dashboard');
    }
  };

  // Auth: Register handler (saves User, Card, starter Links to Firestore)
  const handleRegister = async (name: string, email: string, password: string) => {
    const newUserId = `user-${Date.now()}`;
    const newCardId = `card-${Date.now()}`;

    // Auto-generate clean unique slug
    let baseSlug = name
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    if (!baseSlug) baseSlug = `user-${Date.now().toString().slice(-4)}`;

    let uniqueSlug = baseSlug;
    let counter = 1;
    while (cards.some((c) => c.slug.toLowerCase() === uniqueSlug.toLowerCase())) {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    const newUser: User = {
      id: newUserId,
      email,
      password,
      role: 'client',
      name,
      plan: 'STARTER',
      formule: 'starter',
      createdAt: new Date().toISOString(),
      company: 'Indépendant',
      status: 'active',
    };

    const newCard: Card = {
      id: newCardId,
      userId: newUserId,
      slug: uniqueSlug,
      displayName: name,
      bio: 'Membre VORTEX QR • Retrouvez mes réseaux et coordonnées',
      themeColor: '#4f46e5',
    };

    // Starter links
    const starterLinks: CardLink[] = [
      {
        id: `link-${Date.now()}-1`,
        cardId: newCardId,
        type: 'whatsapp',
        label: 'WhatsApp Direct',
        value: '+33600000000',
        order: 1,
        active: true,
      },
      {
        id: `link-${Date.now()}-2`,
        cardId: newCardId,
        type: 'instagram',
        label: 'Instagram',
        value: `@${uniqueSlug.replace(/-/g, '_')}`,
        order: 2,
        active: true,
      },
      {
        id: `link-${Date.now()}-3`,
        cardId: newCardId,
        type: 'website',
        label: 'Mon Site Web',
        value: `https://${uniqueSlug}.com`,
        order: 3,
        active: true,
      },
    ];

    // Optimistic state update
    setUsers((prev) => [newUser, ...prev]);
    setCards((prev) => [newCard, ...prev]);
    setLinks((prev) => [...starterLinks, ...prev]);
    setCurrentUser(newUser);
    setCurrentSlug(uniqueSlug);
    handleNavigate('dashboard');

    // Persist to Cloud Firestore
    try {
      await saveUserToFirestore(newUser);
      await saveCardToFirestore(newCard);
      await saveMultipleLinksToFirestore(starterLinks);
    } catch (err) {
      console.error('[Firestore] Error saving registered user to Firestore:', err);
    }
  };

  // Auth: Logout handler
  const handleLogout = () => {
    setCurrentUser(null);
    handleNavigate('auth');
  };

  // Card: Update handler (persists to Firestore)
  const handleUpdateCard = async (updatedCard: Card) => {
    setCards((prev) => prev.map((c) => (c.id === updatedCard.id ? updatedCard : c)));
    setCurrentSlug(updatedCard.slug);

    try {
      await saveCardToFirestore(updatedCard);
    } catch (err) {
      console.error('[Firestore] Error updating card in Firestore:', err);
    }
  };

  // Links: Add link (persists to Firestore)
  const handleAddLink = async (newLinkData: Omit<CardLink, 'id' | 'cardId' | 'order'>) => {
    if (!userCard) return;
    const currentCardLinks = links.filter((l) => l.cardId === userCard.id);
    const maxOrder = currentCardLinks.reduce((max, l) => Math.max(max, l.order), 0);

    const newLink: CardLink = {
      id: `link-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      cardId: userCard.id,
      order: maxOrder + 1,
      ...newLinkData,
    };

    setLinks((prev) => [...prev, newLink]);

    try {
      await saveLinkToFirestore(newLink);
    } catch (err) {
      console.error('[Firestore] Error adding link to Firestore:', err);
    }
  };

  // Links: Update link (persists to Firestore)
  const handleUpdateLink = async (updatedLink: CardLink) => {
    setLinks((prev) => prev.map((l) => (l.id === updatedLink.id ? updatedLink : l)));
    try {
      await saveLinkToFirestore(updatedLink);
    } catch (err) {
      console.error('[Firestore] Error updating link in Firestore:', err);
    }
  };

  // Links: Toggle active/inactive (persists to Firestore)
  const handleToggleLink = async (linkId: string) => {
    const targetLink = links.find((l) => l.id === linkId);
    if (!targetLink) return;

    const toggledLink = { ...targetLink, active: !targetLink.active };
    setLinks((prev) => prev.map((l) => (l.id === linkId ? toggledLink : l)));

    try {
      await saveLinkToFirestore(toggledLink);
    } catch (err) {
      console.error('[Firestore] Error toggling link in Firestore:', err);
    }
  };

  // Links: Reorder link (persists to Firestore)
  const handleReorderLink = async (linkId: string, direction: 'up' | 'down') => {
    if (!userCard) return;
    const cardLinks = links
      .filter((l) => l.cardId === userCard.id)
      .sort((a, b) => a.order - b.order);

    const index = cardLinks.findIndex((l) => l.id === linkId);
    if (index === -1) return;

    if (direction === 'up' && index > 0) {
      const current = cardLinks[index];
      const previous = cardLinks[index - 1];
      const tempOrder = current.order;
      current.order = previous.order;
      previous.order = tempOrder;
    } else if (direction === 'down' && index < cardLinks.length - 1) {
      const current = cardLinks[index];
      const next = cardLinks[index + 1];
      const tempOrder = current.order;
      current.order = next.order;
      next.order = tempOrder;
    }

    const updatedLinksList = links.map((l) => {
      const found = cardLinks.find((cl) => cl.id === l.id);
      return found ? { ...l, order: found.order } : l;
    });

    setLinks(updatedLinksList);

    try {
      await saveMultipleLinksToFirestore(cardLinks);
    } catch (err) {
      console.error('[Firestore] Error reordering links in Firestore:', err);
    }
  };

  // Links: Delete link (persists to Firestore)
  const handleDeleteLink = async (linkId: string) => {
    setLinks((prev) => prev.filter((l) => l.id !== linkId));
    try {
      await deleteLinkFromFirestore(linkId);
    } catch (err) {
      console.error('[Firestore] Error deleting link from Firestore:', err);
    }
  };

  // Admin / Client: Upgrade Formule (persists to Firestore)
  const handleUpgradeFormule = async (newFormule: FormuleType) => {
    if (!currentUser) return;
    const norm = newFormule.toLowerCase() as FormuleType;
    const planUpper = norm.toUpperCase() as PlanType;

    const updatedUser: User = {
      ...currentUser,
      formule: norm,
      plan: planUpper,
    };

    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedUser : u)));
    setCurrentUser(updatedUser);

    try {
      await saveUserToFirestore(updatedUser);
    } catch (err) {
      console.error('[Firestore] Error saving user formule to Firestore:', err);
    }
  };

  // Admin: Update User (persists to Firestore)
  const handleUpdateUser = async (updatedUser: User) => {
    const rawFormule =
      updatedUser.formule ||
      ((updatedUser.plan ? String(updatedUser.plan).toLowerCase() : 'starter') as FormuleType);
    const cleanUser: User = {
      ...updatedUser,
      formule: rawFormule,
      plan: (updatedUser.plan || rawFormule.toUpperCase()) as PlanType,
    };

    setUsers((prev) => prev.map((u) => (u.id === cleanUser.id ? cleanUser : u)));
    if (currentUser?.id === cleanUser.id) {
      setCurrentUser(cleanUser);
    }

    try {
      await saveUserToFirestore(cleanUser);
    } catch (err) {
      console.error('[Firestore] Error updating user in Firestore:', err);
    }
  };

  // Admin: Add New Client (persists to Firestore)
  const handleAddClient = async (newClientData: {
    name: string;
    email: string;
    company: string;
    plan: PlanType;
    slug: string;
    password?: string;
  }) => {
    const newUserId = `user-${Date.now()}`;
    const newCardId = `card-${Date.now()}`;

    let baseSlug = newClientData.slug
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    if (!baseSlug) baseSlug = `user-${Date.now().toString().slice(-4)}`;

    let uniqueSlug = baseSlug;
    let counter = 1;
    while (cards.some((c) => c.slug.toLowerCase() === uniqueSlug.toLowerCase())) {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    const newUser: User = {
      id: newUserId,
      email: newClientData.email,
      password: newClientData.password || 'password123',
      role: 'client',
      name: newClientData.name,
      plan: newClientData.plan,
      formule: String(newClientData.plan).toLowerCase() as FormuleType,
      createdAt: new Date().toISOString(),
      company: newClientData.company,
      status: 'active',
    };

    const newCard: Card = {
      id: newCardId,
      userId: newUserId,
      slug: uniqueSlug,
      displayName: newClientData.name,
      bio: `Membre VORTEX QR • ${newClientData.company || 'Coordonnées directes'}`,
      themeColor: '#4f46e5',
    };

    const starterLinks: CardLink[] = [
      {
        id: `link-${Date.now()}-1`,
        cardId: newCardId,
        type: 'whatsapp',
        label: 'WhatsApp Pro',
        value: '+33600000000',
        order: 1,
        active: true,
      },
      {
        id: `link-${Date.now()}-2`,
        cardId: newCardId,
        type: 'instagram',
        label: 'Instagram',
        value: `@${uniqueSlug.replace(/-/g, '_')}`,
        order: 2,
        active: true,
      },
      {
        id: `link-${Date.now()}-3`,
        cardId: newCardId,
        type: 'website',
        label: 'Site Web',
        value: `https://${uniqueSlug}.com`,
        order: 3,
        active: true,
      },
    ];

    setUsers((prev) => [newUser, ...prev]);
    setCards((prev) => [newCard, ...prev]);
    setLinks((prev) => [...starterLinks, ...prev]);

    try {
      await saveUserToFirestore(newUser);
      await saveCardToFirestore(newCard);
      await saveMultipleLinksToFirestore(starterLinks);
    } catch (err) {
      console.error('[Firestore] Error adding client to Firestore:', err);
    }
  };

  // Admin: Delete Client (persists to Firestore)
  const handleDeleteClient = async (userId: string) => {
    const userCards = cards.filter((c) => c.userId === userId);
    const cardIds = userCards.map((c) => c.id);

    setUsers((prev) => prev.filter((u) => u.id !== userId));
    setCards((prev) => prev.filter((c) => c.userId !== userId));
    setLinks((prev) => prev.filter((l) => !cardIds.includes(l.cardId)));
    setScans((prev) => prev.filter((s) => !cardIds.includes(s.card_id)));

    try {
      for (const card of userCards) {
        await deleteCardFromFirestore(card.id);
      }
    } catch (err) {
      console.error('[Firestore] Error deleting client from Firestore:', err);
    }
  };

  // Admin: Impersonate Client
  const handleImpersonateUser = (clientUser: User) => {
    setCurrentUser(clientUser);
    const foundCard = cards.find((c) => c.userId === clientUser.id);
    if (foundCard) {
      setCurrentSlug(foundCard.slug);
    }
    handleNavigate('dashboard');
  };

  // Screen rendering
  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return <LandingScreen onNavigate={handleNavigate} currentUser={currentUser} />;

      case 'pricing':
        return (
          <PricingScreen
            onNavigate={handleNavigate}
            currentUser={currentUser}
            onUpgradeFormule={handleUpgradeFormule}
          />
        );

      case 'auth':
        return (
          <AuthScreen
            users={users}
            onLogin={handleLogin}
            onRegister={handleRegister}
            onNavigate={handleNavigate}
          />
        );

      case 'dashboard':
        if (!currentUser) {
          return (
            <AuthScreen
              users={users}
              onLogin={handleLogin}
              onRegister={handleRegister}
              onNavigate={handleNavigate}
            />
          );
        }
        return (
          <DashboardScreen
            user={currentUser}
            card={userCard}
            links={links}
            scans={scans}
            allCards={cards}
            onUpdateCard={handleUpdateCard}
            onAddLink={handleAddLink}
            onUpdateLink={handleUpdateLink}
            onToggleLink={handleToggleLink}
            onReorderLink={handleReorderLink}
            onDeleteLink={handleDeleteLink}
            onLogout={handleLogout}
            onNavigate={handleNavigate}
            onViewPublicProfile={handleViewPublicProfile}
            onUpgradeFormule={handleUpgradeFormule}
          />
        );

      case 'admin':
        return (
          <AdminScreen
            currentUser={currentUser || users.find((u) => u.role === 'admin') || users[0]}
            users={users}
            cards={cards}
            links={links}
            scans={scans}
            onNavigate={handleNavigate}
            onUpdateUser={handleUpdateUser}
            onAddClient={handleAddClient}
            onDeleteClient={handleDeleteClient}
            onImpersonateUser={handleImpersonateUser}
            onViewCard={handleViewPublicProfile}
            onLogout={handleLogout}
          />
        );

      case 'public_profile':
        return (
          <PublicProfileScreen
            cards={cards}
            links={links}
            users={users}
            currentSlug={currentSlug}
            onSelectSlug={handleSelectSlug}
            onNavigate={handleNavigate}
            isLoggedIn={!!currentUser}
            onRecordScan={handleRecordScan}
            isLoading={isFirestoreLoading}
          />
        );

      default:
        return (
          <DashboardScreen
            user={currentUser || users[0]}
            card={userCard}
            links={links}
            scans={scans}
            allCards={cards}
            onUpdateCard={handleUpdateCard}
            onAddLink={handleAddLink}
            onUpdateLink={handleUpdateLink}
            onToggleLink={handleToggleLink}
            onReorderLink={handleReorderLink}
            onDeleteLink={handleDeleteLink}
            onLogout={handleLogout}
            onNavigate={handleNavigate}
            onViewPublicProfile={handleViewPublicProfile}
          />
        );
    }
  };

  // If currently viewing a public card profile (/u/[slug]), render it COMPLETELY standalone without any app header or navigation
  if (currentScreen === 'public_profile') {
    return (
      <PublicProfileScreen
        cards={cards}
        links={links}
        users={users}
        currentSlug={currentSlug}
        onSelectSlug={handleSelectSlug}
        onNavigate={handleNavigate}
        isLoggedIn={!!currentUser}
        onRecordScan={handleRecordScan}
        isLoading={isFirestoreLoading}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col text-slate-100 font-sans selection:bg-indigo-600 selection:text-white">
      {/* Top Application Header & Screen Switcher */}
      <TopHeader
        currentScreen={currentScreen}
        onSelectScreen={handleNavigate}
        isMobileFrame={isMobileFrame}
        onToggleMobileFrame={() => setIsMobileFrame(!isMobileFrame)}
        currentUser={currentUser}
        currentCard={userCard}
      />

      {/* Main Container */}
      <main className="flex-1 w-full flex flex-col items-center">
        {isMobileFrame ? (
          <div className="py-6 px-4 w-full flex justify-center items-center">
            <div className="relative w-full max-w-[420px] min-h-[820px] bg-[#0a0a0a] rounded-[48px] shadow-2xl shadow-indigo-950/30 border-[10px] border-[#18181b] overflow-hidden ring-1 ring-slate-800">
              {/* Dynamic Island / Top Notch */}
              <div className="sticky top-0 inset-x-0 h-6 bg-[#0a0a0a] z-40 flex items-center justify-center">
                <div className="w-24 h-4 bg-[#18181b] rounded-full mt-1 flex items-center justify-end px-2 border border-slate-800">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/60" />
                </div>
              </div>

              {/* Mobile Content Screen */}
              <div className="overflow-y-auto max-h-[770px] scrollbar-none bg-[#0a0a0a]">
                {renderScreen()}
              </div>

              {/* Bottom Home Indicator */}
              <div className="sticky bottom-0 inset-x-0 h-4 bg-[#0a0a0a] z-40 flex items-center justify-center pb-1">
                <div className="w-32 h-1 bg-slate-700 rounded-full" />
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full flex-1 bg-[#050505]">{renderScreen()}</div>
        )}
      </main>
    </div>
  );
}

