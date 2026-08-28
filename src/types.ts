export type ScreenType =
  | 'mockup'
  | 'landing'
  | 'pricing'
  | 'auth'
  | 'dashboard'
  | 'public_profile'
  | 'admin'
  | 'scanner';

export type PlanType = 'starter' | 'pro' | 'business';

export interface SocialLink {
  id: string;
  type: 'linkedin' | 'twitter' | 'instagram' | 'tiktok' | 'snapchat' | 'whatsapp' | 'website' | 'email' | 'phone' | 'github' | 'custom';
  label: string;
  url: string;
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
