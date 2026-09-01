import { CardLink, NetworkType } from '../types';

/**
 * Resolves a CardLink into a valid, browser-executable URL
 */
export function resolveLinkUrl(link: CardLink): string {
  const val = link.value.trim();
  if (!val) return '#';

  switch (link.type) {
    case 'whatsapp': {
      // Remove spaces, dashes, parentheses, plus signs
      const cleaned = val.replace(/[^0-9]/g, '');
      return `https://wa.me/${cleaned}`;
    }

    case 'phone': {
      return `tel:${val.replace(/[^0-9+]/g, '')}`;
    }

    case 'email': {
      return `mailto:${val.replace(/^mailto:/i, '')}`;
    }

    case 'instagram': {
      if (val.startsWith('http://') || val.startsWith('https://')) {
        return val;
      }
      const cleanHandle = val.replace(/^@/, '');
      return `https://instagram.com/${cleanHandle}`;
    }

    case 'tiktok': {
      if (val.startsWith('http://') || val.startsWith('https://')) {
        return val;
      }
      const cleanHandle = val.startsWith('@') ? val : `@${val}`;
      return `https://tiktok.com/${cleanHandle}`;
    }

    case 'snapchat': {
      if (val.startsWith('http://') || val.startsWith('https://')) {
        return val;
      }
      const cleanHandle = val.replace(/^@/, '');
      return `https://snapchat.com/add/${cleanHandle}`;
    }

    case 'linkedin': {
      if (val.startsWith('http://') || val.startsWith('https://')) {
        return val;
      }
      const cleanHandle = val.replace(/^in\//, '').replace(/^\//, '');
      return `https://linkedin.com/in/${cleanHandle}`;
    }

    case 'twitter': {
      if (val.startsWith('http://') || val.startsWith('https://')) {
        return val;
      }
      const cleanHandle = val.replace(/^@/, '');
      return `https://x.com/${cleanHandle}`;
    }

    case 'website':
    case 'custom':
    default: {
      if (val.startsWith('http://') || val.startsWith('https://')) {
        return val;
      }
      return `https://${val}`;
    }
  }
}

/**
 * Returns metadata for network types (default label, placeholder, helper info)
 */
export const NETWORK_META: Record<
  NetworkType,
  {
    name: string;
    placeholder: string;
    prefixText?: string;
    defaultLabel: string;
    accentColor: string;
    bgColor: string;
    textColor: string;
  }
> = {
  whatsapp: {
    name: 'WhatsApp',
    placeholder: '+33612345678 ou 0612345678',
    prefixText: 'wa.me/',
    defaultLabel: 'WhatsApp',
    accentColor: '#22c55e',
    bgColor: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    textColor: 'text-emerald-400',
  },
  instagram: {
    name: 'Instagram',
    placeholder: '@votre_pseudo ou pseudo',
    prefixText: 'instagram.com/',
    defaultLabel: 'Instagram',
    accentColor: '#e1306c',
    bgColor: 'bg-pink-500/10 border-pink-500/30 text-pink-400',
    textColor: 'text-pink-400',
  },
  tiktok: {
    name: 'TikTok',
    placeholder: '@votre_pseudo',
    prefixText: 'tiktok.com/@',
    defaultLabel: 'TikTok',
    accentColor: '#06b6d4',
    bgColor: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
    textColor: 'text-cyan-400',
  },
  snapchat: {
    name: 'Snapchat',
    placeholder: 'pseudo_snap',
    prefixText: 'snapchat.com/add/',
    defaultLabel: 'Snapchat',
    accentColor: '#eab308',
    bgColor: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400',
    textColor: 'text-yellow-400',
  },
  linkedin: {
    name: 'LinkedIn',
    placeholder: 'prenom-nom ou URL profil',
    prefixText: 'linkedin.com/in/',
    defaultLabel: 'LinkedIn',
    accentColor: '#0077b5',
    bgColor: 'bg-sky-500/10 border-sky-500/30 text-sky-400',
    textColor: 'text-sky-400',
  },
  twitter: {
    name: 'X (Twitter)',
    placeholder: '@votre_compte',
    prefixText: 'x.com/',
    defaultLabel: 'X (Twitter)',
    accentColor: '#a855f7',
    bgColor: 'bg-purple-500/10 border-purple-500/30 text-purple-400',
    textColor: 'text-purple-400',
  },
  website: {
    name: 'Site Web',
    placeholder: 'mon-site.fr ou https://mon-site.fr',
    prefixText: 'https://',
    defaultLabel: 'Site Web',
    accentColor: '#6366f1',
    bgColor: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400',
    textColor: 'text-indigo-400',
  },
  phone: {
    name: 'Téléphone',
    placeholder: '+33 6 12 34 56 78',
    prefixText: 'tel:',
    defaultLabel: 'Téléphone',
    accentColor: '#10b981',
    bgColor: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    textColor: 'text-emerald-400',
  },
  email: {
    name: 'Email',
    placeholder: 'contact@exemple.com',
    prefixText: 'mailto:',
    defaultLabel: 'Envoyer un Email',
    accentColor: '#3b82f6',
    bgColor: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
    textColor: 'text-blue-400',
  },
  custom: {
    name: 'Lien Personnalisé',
    placeholder: 'https://monlien.com',
    prefixText: 'https://',
    defaultLabel: 'Mon Lien',
    accentColor: '#8b5cf6',
    bgColor: 'bg-violet-500/10 border-violet-500/30 text-violet-400',
    textColor: 'text-violet-400',
  },
};
