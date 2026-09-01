import React from 'react';
import { NetworkType } from '../types';
import {
  Globe,
  Phone,
  Mail,
  Linkedin,
  Twitter,
  Link as LinkIcon,
  MessageCircle,
} from 'lucide-react';

interface NetworkIconProps {
  type: NetworkType;
  className?: string;
}

export const NetworkIcon: React.FC<NetworkIconProps> = ({ type, className = 'w-5 h-5' }) => {
  switch (type) {
    case 'whatsapp':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      );

    case 'instagram':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );

    case 'tiktok':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.81 4.48 6.27 6.27 0 0 0 1.88-4.47V8.45a8.28 8.28 0 0 0 4.9 1.58V6.69z" />
        </svg>
      );

    case 'snapchat':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12.003 2c-3.13 0-5.32 2.37-5.32 5.62 0 .86.2 2.05.7 3.03.11.23.03.49-.18.63-.65.44-1.63.78-2.02 1.34-.33.48-.05.99.64 1.25.75.28 1.4.15 2.05.02.16-.03.32.06.37.22.25.78.89 1.74 2.21 2.09.28.08.45.34.42.63-.09.84-.71 1.74-2.52 2.14-.54.12-.67.48-.48.74.37.5 1.74.79 3.01.79 1.09 0 2.17-.23 3.12-.79.19-.11.43-.07.57.1.37.45 1.05.81 2.08.81.99 0 1.63-.34 1.99-.78.19-.24.08-.6-.44-.72-1.78-.4-2.39-1.28-2.48-2.11-.03-.28.14-.54.41-.62 1.32-.36 1.96-1.31 2.21-2.09.05-.16.21-.25.37-.22.65.13 1.3.26 2.05-.02.69-.26.97-.77.64-1.25-.39-.56-1.37-.9-2.02-1.34-.21-.14-.29-.4-.18-.63.5-.98.7-2.17.7-3.03C17.323 4.37 15.133 2 12.003 2z" />
        </svg>
      );

    case 'linkedin':
      return <Linkedin className={className} />;

    case 'twitter':
      return <Twitter className={className} />;

    case 'website':
      return <Globe className={className} />;

    case 'phone':
      return <Phone className={className} />;

    case 'email':
      return <Mail className={className} />;

    case 'custom':
    default:
      return <LinkIcon className={className} />;
  }
};
