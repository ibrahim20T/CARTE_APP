import { UserProfile } from '../types';

export function generateVCardString(profile: UserProfile): string {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${profile.lastName};${profile.firstName};;;`,
    `FN:${profile.firstName} ${profile.lastName}`,
    `ORG:${profile.company};`,
    `TITLE:${profile.role}`,
    `TEL;TYPE=CELL,VOICE:${profile.phone}`,
    `EMAIL;TYPE=WORK,INTERNET:${profile.email}`,
    `URL:${profile.website ? (profile.website.startsWith('http') ? profile.website : `https://${profile.website}`) : ''}`,
    `NOTE:${profile.bio || 'Digital Business Card via Nexus Connect'}`,
    ...profile.links
      .filter((l) => l.active)
      .map((l) => `X-SOCIALPROFILE;type=${l.label.toLowerCase()}:${l.url}`),
    'END:VCARD',
  ].join('\r\n');

  return vcard;
}

export function downloadVCard(profile: UserProfile) {
  const vcardText = generateVCardString(profile);
  const blob = new Blob([vcardText], { type: 'text/vcard;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${profile.firstName}_${profile.lastName}_contact.vcf`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
