import { User, FormuleType, PlanType } from '../types';

/**
 * Extrait et normalise la formule d'un utilisateur ('starter' | 'pro' | 'business' | 'enterprise')
 */
export function getEffectiveFormule(user?: User | null): FormuleType {
  if (!user) return 'starter';
  const raw = user.formule || user.plan || 'starter';
  const normalized = String(raw).toLowerCase().trim() as FormuleType;
  if (['starter', 'pro', 'business', 'enterprise'].includes(normalized)) {
    return normalized;
  }
  return 'starter';
}

/**
 * En starter: bloque l'accès au dashboard d'édition.
 * En pro et business: accès complet.
 */
export function canEditDashboard(user?: User | null): boolean {
  if (!user) return false;
  if (user.role === 'admin') return true;
  const formule = getEffectiveFormule(user);
  return formule === 'pro' || formule === 'business' || formule === 'enterprise';
}

/**
 * En starter: limite à 1 lien actif.
 * En pro et business: liens illimités.
 */
export function getMaxActiveLinks(user?: User | null): number {
  if (!user) return 1;
  if (user.role === 'admin') return 999;
  const formule = getEffectiveFormule(user);
  if (formule === 'starter') return 1;
  return 999; // illimité
}

/**
 * Nom lisible de la formule
 */
export function getFormuleLabel(formule: FormuleType | string): string {
  const norm = String(formule).toLowerCase();
  switch (norm) {
    case 'starter':
      return 'Starter (Gratuit)';
    case 'pro':
      return 'Pro (29€/mois)';
    case 'business':
      return 'Business (99€/mois)';
    case 'enterprise':
      return 'Enterprise';
    default:
      return 'Starter (Gratuit)';
  }
}
