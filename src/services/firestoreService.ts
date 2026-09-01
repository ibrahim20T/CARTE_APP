import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  getDoc,
  query,
  where,
  onSnapshot,
  writeBatch,
  Unsubscribe,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Card, CardLink, User, Scan } from '../types';
import { INITIAL_USERS, INITIAL_CARDS, INITIAL_LINKS, INITIAL_SCANS } from '../data/initialData';

const CARDS_COLLECTION = 'cards';
const LINKS_COLLECTION = 'links';
const USERS_COLLECTION = 'users';
const SCANS_COLLECTION = 'scans';

/**
 * Seed initial data if Firestore collections are empty.
 * Ensures initial profiles (e.g. ibrah-benzs, alex-rivers, etc.) exist in the cloud for all visitors.
 */
export async function seedInitialDataIfEmpty(): Promise<void> {
  try {
    const cardsSnapshot = await getDocs(collection(db, CARDS_COLLECTION));
    if (cardsSnapshot.empty) {
      console.log('[Firestore] Seeding initial data into Firestore...');
      const batch = writeBatch(db);

      // Seed Users
      INITIAL_USERS.forEach((user) => {
        const userRef = doc(db, USERS_COLLECTION, user.id);
        batch.set(userRef, user);
      });

      // Seed Cards
      INITIAL_CARDS.forEach((card) => {
        const cardRef = doc(db, CARDS_COLLECTION, card.id);
        batch.set(cardRef, card);
      });

      // Seed Links
      INITIAL_LINKS.forEach((link) => {
        const linkRef = doc(db, LINKS_COLLECTION, link.id);
        batch.set(linkRef, link);
      });

      // Seed Scans
      INITIAL_SCANS.forEach((scan) => {
        const scanRef = doc(db, SCANS_COLLECTION, scan.id);
        batch.set(scanRef, scan);
      });

      await batch.commit();
      console.log('[Firestore] Initial data successfully seeded into Firestore.');
    }
  } catch (error) {
    console.error('[Firestore] Error while checking/seeding initial data:', error);
  }
}

/**
 * Real-time subscription to all Cards in Firestore.
 */
export function subscribeCards(callback: (cards: Card[]) => void): Unsubscribe {
  const cardsRef = collection(db, CARDS_COLLECTION);
  return onSnapshot(
    cardsRef,
    (snapshot) => {
      const cardsList: Card[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          userId: data.userId || '',
          slug: data.slug || '',
          displayName: data.displayName || '',
          logoUrl: data.logoUrl || undefined,
          bio: data.bio || undefined,
          themeColor: data.themeColor || undefined,
        };
      });
      callback(cardsList);
    },
    (error) => {
      console.error('[Firestore] Error in subscribeCards:', error);
    }
  );
}

/**
 * Real-time subscription to all Links in Firestore.
 */
export function subscribeLinks(callback: (links: CardLink[]) => void): Unsubscribe {
  const linksRef = collection(db, LINKS_COLLECTION);
  return onSnapshot(
    linksRef,
    (snapshot) => {
      const linksList: CardLink[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          cardId: data.cardId || '',
          type: data.type || 'custom',
          label: data.label || '',
          value: data.value || '',
          order: typeof data.order === 'number' ? data.order : 0,
          active: typeof data.active === 'boolean' ? data.active : true,
        };
      });
      callback(linksList);
    },
    (error) => {
      console.error('[Firestore] Error in subscribeLinks:', error);
    }
  );
}

/**
 * Real-time subscription to all Users in Firestore.
 */
export function subscribeUsers(callback: (users: User[]) => void): Unsubscribe {
  const usersRef = collection(db, USERS_COLLECTION);
  return onSnapshot(
    usersRef,
    (snapshot) => {
      const usersList: User[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          email: data.email || '',
          password: data.password || undefined,
          role: data.role || 'client',
          name: data.name || '',
          formule: data.formule || undefined,
          plan: data.plan || undefined,
          createdAt: data.createdAt || undefined,
          company: data.company || undefined,
          status: data.status || 'active',
          avatarUrl: data.avatarUrl || undefined,
        };
      });
      callback(usersList);
    },
    (error) => {
      console.error('[Firestore] Error in subscribeUsers:', error);
    }
  );
}

/**
 * Real-time subscription to all Scans in Firestore.
 */
export function subscribeScans(callback: (scans: Scan[]) => void): Unsubscribe {
  const scansRef = collection(db, SCANS_COLLECTION);
  return onSnapshot(
    scansRef,
    (snapshot) => {
      const scansList: Scan[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          card_id: data.card_id || data.cardId || '',
          date: data.date || new Date().toISOString(),
        };
      });
      callback(scansList);
    },
    (error) => {
      console.error('[Firestore] Error in subscribeScans:', error);
    }
  );
}

/**
 * Direct lookup for a single public card by slug with all its links and owner.
 * Useful for fast single-card queries on /u/:slug.
 */
export async function getCardBySlugDirect(
  slug: string
): Promise<{ card: Card | null; links: CardLink[]; user: User | null }> {
  const cleanSlug = (slug || '').trim().toLowerCase();
  if (!cleanSlug) return { card: null, links: [], user: null };

  try {
    const q = query(collection(db, CARDS_COLLECTION), where('slug', '==', cleanSlug));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      // Fallback check case-insensitively across all cards if needed
      const allCardsSnap = await getDocs(collection(db, CARDS_COLLECTION));
      const match = allCardsSnap.docs.find(
        (d) => (d.data().slug || '').toLowerCase() === cleanSlug
      );
      if (!match) return { card: null, links: [], user: null };

      const cardData = match.data();
      const card: Card = {
        id: match.id,
        userId: cardData.userId || '',
        slug: cardData.slug || cleanSlug,
        displayName: cardData.displayName || '',
        logoUrl: cardData.logoUrl || undefined,
        bio: cardData.bio || undefined,
        themeColor: cardData.themeColor || undefined,
      };
      return fetchCardRelations(card);
    }

    const docSnap = snapshot.docs[0];
    const cardData = docSnap.data();
    const card: Card = {
      id: docSnap.id,
      userId: cardData.userId || '',
      slug: cardData.slug || cleanSlug,
      displayName: cardData.displayName || '',
      logoUrl: cardData.logoUrl || undefined,
      bio: cardData.bio || undefined,
      themeColor: cardData.themeColor || undefined,
    };

    return fetchCardRelations(card);
  } catch (error) {
    console.error('[Firestore] Error fetching card by slug:', error);
    return { card: null, links: [], user: null };
  }
}

async function fetchCardRelations(
  card: Card
): Promise<{ card: Card; links: CardLink[]; user: User | null }> {
  // Fetch links for this card
  const linksQuery = query(collection(db, LINKS_COLLECTION), where('cardId', '==', card.id));
  const linksSnap = await getDocs(linksQuery);
  const links: CardLink[] = linksSnap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      cardId: data.cardId || card.id,
      type: data.type || 'custom',
      label: data.label || '',
      value: data.value || '',
      order: typeof data.order === 'number' ? data.order : 0,
      active: typeof data.active === 'boolean' ? data.active : true,
    };
  });

  // Fetch owner user
  let user: User | null = null;
  if (card.userId) {
    const userDocRef = doc(db, USERS_COLLECTION, card.userId);
    const userSnap = await getDoc(userDocRef);
    if (userSnap.exists()) {
      const uData = userSnap.data();
      user = {
        id: userSnap.id,
        email: uData.email || '',
        role: uData.role || 'client',
        name: uData.name || '',
        formule: uData.formule || undefined,
        plan: uData.plan || undefined,
        company: uData.company || undefined,
        status: uData.status || 'active',
        avatarUrl: uData.avatarUrl || undefined,
      };
    }
  }

  return { card, links, user };
}

// ----------------------------------------------------
// CRUD MUTATIONS ON FIRESTORE
// ----------------------------------------------------

export async function saveCardToFirestore(card: Card): Promise<void> {
  const cardRef = doc(db, CARDS_COLLECTION, card.id);
  await setDoc(cardRef, card, { merge: true });
}

export async function deleteCardFromFirestore(cardId: string): Promise<void> {
  const cardRef = doc(db, CARDS_COLLECTION, cardId);
  await deleteDoc(cardRef);

  // Also delete associated links
  const linksQ = query(collection(db, LINKS_COLLECTION), where('cardId', '==', cardId));
  const linksSnap = await getDocs(linksQ);
  const batch = writeBatch(db);
  linksSnap.docs.forEach((d) => batch.delete(d.ref));
  await batch.commit();
}

export async function saveLinkToFirestore(link: CardLink): Promise<void> {
  const linkRef = doc(db, LINKS_COLLECTION, link.id);
  await setDoc(linkRef, link, { merge: true });
}

export async function saveMultipleLinksToFirestore(linksList: CardLink[]): Promise<void> {
  const batch = writeBatch(db);
  linksList.forEach((link) => {
    const linkRef = doc(db, LINKS_COLLECTION, link.id);
    batch.set(linkRef, link, { merge: true });
  });
  await batch.commit();
}

export async function deleteLinkFromFirestore(linkId: string): Promise<void> {
  const linkRef = doc(db, LINKS_COLLECTION, linkId);
  await deleteDoc(linkRef);
}

export async function saveUserToFirestore(user: User): Promise<void> {
  const userRef = doc(db, USERS_COLLECTION, user.id);
  await setDoc(userRef, user, { merge: true });
}

export async function recordScanToFirestore(cardId: string): Promise<void> {
  const scanId = `scan-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const scanRef = doc(db, SCANS_COLLECTION, scanId);
  await setDoc(scanRef, {
    id: scanId,
    card_id: cardId,
    date: new Date().toISOString(),
  });
}
