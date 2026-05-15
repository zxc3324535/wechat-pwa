import { create } from 'zustand';
import { db, Contact, UserProfile, initDB } from '@/db';

interface ContactState {
  contacts: Contact[];
  userProfile: UserProfile | null;
  loading: boolean;
  loadData: () => Promise<void>;
  updateUserProfile: (profile: Partial<UserProfile>) => Promise<void>;
  updateContact: (id: string, data: Partial<Contact>) => Promise<void>;
}

export const useContactStore = create<ContactState>((set, get) => ({
  contacts: [],
  userProfile: null,
  loading: true,

  loadData: async () => {
    try {
      await initDB();
      const [contacts, userProfile] = await Promise.all([
        db.contacts.toArray(),
        db.userProfile.get('me'),
      ]);
      set({ contacts, userProfile: userProfile || null, loading: false });
    } catch (e) {
      console.error('Failed to load data:', e);
      set({ loading: false });
    }
  },

  updateUserProfile: async (profile) => {
    const current = get().userProfile;
    if (!current) return;
    const updated = { ...current, ...profile };
    await db.userProfile.put(updated);
    set({ userProfile: updated });
  },

  updateContact: async (id, data) => {
    const contact = await db.contacts.get(id);
    if (!contact) return;
    const updated = { ...contact, ...data };
    await db.contacts.put(updated);
    set({ contacts: get().contacts.map((c) => (c.id === id ? updated : c)) });
  },
}));
