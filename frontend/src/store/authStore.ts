/**
 * Auth store — holds the currently logged-in user.
 * Populated after Firebase login/register.
 * Cleared on logout.
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CitizenProfile } from '@/lib/firebaseAuth';

interface AuthStore {
  user:    CitizenProfile | null;
  setUser: (u: CitizenProfile | null) => void;
  clear:   () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user:    null,
      setUser: (u) => set({ user: u }),
      clear:   ()  => set({ user: null }),
    }),
    { name: 'civicflow-auth' },
  ),
);
