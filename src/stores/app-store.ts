import { create } from "zustand";
import type { UserRole, User } from "@/lib/types";
import { translations, Language } from "@/lib/translations";

interface AppState {
  isAuthenticated: boolean;
  currentUser: User | null;
  sidebarCollapsed: boolean;
  currentRole: UserRole; // Keeping for compatibility, though NomadSync might simplify roles
  language: Language;

  login: (role: UserRole) => void;
  logout: () => void;
  setRole: (role: UserRole) => void;
  toggleSidebar: () => void;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations.en) => string;
}

// Mock User for NomadSync
const mockUser: User = {
  id: "u1",
  name: "Alex Traveler",
  email: "alex@nomadsync.com",
  role: "fleet_manager", // Reusing existing type for now to avoid breaking types.ts immediately
  avatar: "https://i.pravatar.cc/150?u=alex",
};

export const useAppStore = create<AppState>((set, get) => ({
  isAuthenticated: false,
  currentUser: null,
  sidebarCollapsed: false,
  currentRole: "fleet_manager",
  language: "en",

  login: (role) =>
    set({ isAuthenticated: true, currentUser: mockUser, currentRole: role }),
  logout: () =>
    set({ isAuthenticated: false, currentUser: null }),
  setRole: (role) =>
    set({ currentRole: role }),
  toggleSidebar: () =>
    set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setLanguage: (lang) =>
    set({ language: lang }),

  t: (key) => {
    const lang = get().language;
    return translations[lang][key] || key;
  }
}));
