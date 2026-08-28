import React, { useState, useEffect } from 'react';
import { ScreenType, UserProfile, ClientEntity, TeamEntity } from './types';
import {
  initialProfile,
  alternativeJohnDoeProfile,
  initialClients,
  initialTeams,
  initialAppStats,
} from './data/mockData';
import { TopHeader } from './components/TopHeader';
import { MockupScreen } from './components/screens/MockupScreen';
import { LandingScreen } from './components/screens/LandingScreen';
import { PricingScreen } from './components/screens/PricingScreen';
import { AuthScreen } from './components/screens/AuthScreen';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { PublicProfileScreen } from './components/screens/PublicProfileScreen';
import { AdminScreen } from './components/screens/AdminScreen';
import { ScannerScreen } from './components/screens/ScannerScreen';
import { CardEditorModal } from './components/modals/CardEditorModal';
import { ShareModal } from './components/modals/ShareModal';
import { NewEntityModal } from './components/modals/NewEntityModal';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('dashboard');
  const [currentProfileKey, setCurrentProfileKey] = useState<'alex' | 'john'>('alex');
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('nexus_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialProfile;
      }
    }
    return initialProfile;
  });

  const [clients, setClients] = useState<ClientEntity[]>(() => {
    const saved = localStorage.getItem('nexus_clients');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialClients;
      }
    }
    return initialClients;
  });

  const [teams, setTeams] = useState<TeamEntity[]>(() => {
    const saved = localStorage.getItem('nexus_teams');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialTeams;
      }
    }
    return initialTeams;
  });

  const [isMobileFrame, setIsMobileFrame] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isNewEntityOpen, setIsNewEntityOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('nexus_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('nexus_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('nexus_teams', JSON.stringify(teams));
  }, [teams]);

  // Handle profile swap (Alex Rivers <-> John Doe)
  const handleSelectProfile = (key: 'alex' | 'john') => {
    setCurrentProfileKey(key);
    if (key === 'alex') {
      setProfile(initialProfile);
    } else {
      setProfile(alternativeJohnDoeProfile);
    }
  };

  const handleAddClient = (newClient: ClientEntity) => {
    setClients([newClient, ...clients]);
  };

  const handleAddTeam = (newTeam: TeamEntity) => {
    setTeams([newTeam, ...teams]);
  };

  const handleDeleteClient = (id: string) => {
    setClients(clients.filter((c) => c.id !== id));
  };

  // Render the active screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'mockup':
        return (
          <MockupScreen
            profile={profile}
            onNavigate={setCurrentScreen}
            onSelectProfile={handleSelectProfile}
            currentProfileKey={currentProfileKey}
          />
        );
      case 'landing':
        return (
          <LandingScreen
            onNavigate={setCurrentScreen}
            isMobileContainer={isMobileFrame}
          />
        );
      case 'pricing':
        return <PricingScreen onNavigate={setCurrentScreen} />;
      case 'auth':
        return (
          <AuthScreen
            onNavigate={setCurrentScreen}
            onLoginSuccess={(email) => {
              if (email.toLowerCase().includes('john')) {
                handleSelectProfile('john');
              } else {
                handleSelectProfile('alex');
              }
            }}
          />
        );
      case 'dashboard':
        return (
          <DashboardScreen
            profile={profile}
            onUpdateProfile={setProfile}
            onNavigate={setCurrentScreen}
            onOpenEditor={() => setIsEditorOpen(true)}
            onOpenShare={() => setIsShareOpen(true)}
          />
        );
      case 'public_profile':
        return (
          <PublicProfileScreen
            profile={profile}
            onNavigate={setCurrentScreen}
            onSelectProfile={handleSelectProfile}
            currentProfileKey={currentProfileKey}
          />
        );
      case 'admin':
        return (
          <AdminScreen
            clients={clients}
            teams={teams}
            stats={{
              ...initialAppStats,
              totalClients: clients.length,
              activeTeams: teams.length,
            }}
            onNavigate={setCurrentScreen}
            onOpenNewEntity={() => setIsNewEntityOpen(true)}
            onDeleteClient={handleDeleteClient}
          />
        );
      case 'scanner':
        return (
          <ScannerScreen
            onNavigate={setCurrentScreen}
            onSelectProfile={handleSelectProfile}
          />
        );
      default:
        return <DashboardScreen
          profile={profile}
          onUpdateProfile={setProfile}
          onNavigate={setCurrentScreen}
          onOpenEditor={() => setIsEditorOpen(true)}
          onOpenShare={() => setIsShareOpen(true)}
        />;
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col text-slate-100 font-sans selection:bg-indigo-600 selection:text-white">
      {/* Top Application Header & Screen Switcher */}
      <TopHeader
        currentScreen={currentScreen}
        onSelectScreen={setCurrentScreen}
        isMobileFrame={isMobileFrame}
        onToggleMobileFrame={() => setIsMobileFrame(!isMobileFrame)}
      />

      {/* Main Screen Container (Responsive or Mobile Device Frame) */}
      <main className="flex-1 w-full flex flex-col items-center">
        {isMobileFrame ? (
          <div className="py-6 px-4 w-full flex justify-center items-center">
            <div className="relative w-full max-w-[420px] min-h-[820px] bg-[#0a0a0a] rounded-[48px] shadow-2xl shadow-indigo-950/20 border-[10px] border-[#18181b] overflow-hidden ring-1 ring-slate-800">
              {/* Dynamic Island / Notch */}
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
          <div className="w-full flex-1 bg-[#050505]">
            {renderScreen()}
          </div>
        )}
      </main>

      {/* Modals */}
      <CardEditorModal
        profile={profile}
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onSave={setProfile}
      />

      <ShareModal
        profile={profile}
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
      />

      <NewEntityModal
        isOpen={isNewEntityOpen}
        onClose={() => setIsNewEntityOpen(false)}
        onAddClient={handleAddClient}
        onAddTeam={handleAddTeam}
      />
    </div>
  );
}
