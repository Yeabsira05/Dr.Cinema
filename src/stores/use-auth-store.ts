import { create } from "zustand";
import type { User } from "@/types/auth";

type AuthStore = {
  token: string | null;
  user: User | null;

  setSession: (token: string, user: User) => void;
  clearSession: () => void;
};

// Shared session data held in memory while the app runs.
export const useAuthStore = create<AuthStore>()((set) => ({
  token: null,
  user: null,

  // set the current session after succesful login
  setSession(token, user) {
    set({ token, user });
  },

  // Clear the in-memory session if user log out for example
  clearSession: () => {
    set({ token: null, user: null });
  },
}));
