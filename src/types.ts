export type UserRole = 'client' | 'admin';

export type FormuleType = 'starter' | 'pro' | 'business' | 'enterprise';
export type PlanType = FormuleType | 'STARTER' | 'PRO' | 'BUSINESS' | 'ENTERPRISE';

export interface User {
  id: string;
  email: string;
  password?: string;
  role: UserRole;
  name?: string;
  formule?: FormuleType; // Formule tarifaire: 'starter' | 'pro' | 'business'
  plan?: PlanType; // Alias pour compatibilité
  createdAt?: string; // Date de création ISO
  company?: string;
  status?: 'active' | 'inactive';
  avatarUrl?: string;
}

export interface Card {
  id: string;
  userId: string;
  slug: string; // unique slug used in /u/[slug]
  displayName: string; // nom affiché
  logoUrl?: string; // logo ou photo (optionnel)
  bio?: string;
  themeColor?: string;
}

export interface Scan {
  id: string;
  card_id: string; // card identifier
  date: string; // ISO format date string
}

export type NetworkType =
  | 'instagram'
  | 'tiktok'
  | 'snapchat'
  | 'whatsapp'
  | 'website'
  | 'phone'
  | 'email'
  | 'linkedin'
  | 'twitter'
  | 'custom';

export interface CardLink {
  id: string;
  cardId: string;
  type: NetworkType;
  label: string;
  value: string; // pseudo, numéro ou URL
  order: number; // ordre d'affichage
  active: boolean; // oui / non
}

export type ScreenType =
  | 'auth'
  | 'dashboard'
  | 'public_profile'
  | 'mockup'
  | 'landing'
  | 'pricing'
  | 'admin'
  | 'scanner';

// Legacy / Helper Types for mock compatibility
export interface SocialLink {
  id: string;
  type: NetworkType;
  label: string;
  url?: string;
  value: string;
  active: boolean;
  color?: string;
}

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  avatarUrl: string;
  coverGradient?: string;
  themeColor: string;
  bio?: string;
  scansCount: number;
  monthlyScans: number;
  scansGrowth: number;
  links: SocialLink[];
}

export interface ClientEntity {
  id: string;
  name: string;
  initials: string;
  plan: 'STARTER' | 'PRO' | 'BUSINESS';
  createdDate: string;
  email: string;
  company: string;
  status: 'active' | 'inactive';
}

export interface TeamEntity {
  id: string;
  name: string;
  membersCount: number;
  status: 'Active' | 'Pending';
  department: string;
  avatars: string[];
}

export interface AppStats {
  totalClients: number;
  activeTeams: number;
  scansToday: string;
  uptime: string;
}
