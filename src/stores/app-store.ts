import { create } from "zustand";
import type { UserRole, User } from "@/lib/types";

interface AppState {
  isAuthenticated: boolean;
  currentUser: User | null;
  sidebarCollapsed: boolean;
  currentRole: UserRole;
  login: (role: UserRole) => void;
  logout: () => void;
  setRole: (role: UserRole) => void;
  toggleSidebar: () => void;
}

const roleUsers: Record<UserRole, User> = {
  fleet_manager: { id: "u1", name: "Alex Mercer", email: "alex@fleetflow.io", role: "fleet_manager" },
  dispatcher: { id: "u2", name: "Jordan Blake", email: "jordan@fleetflow.io", role: "dispatcher" },
  safety_officer: { id: "u3", name: "Morgan Reed", email: "morgan@fleetflow.io", role: "safety_officer" },
  financial_analyst: { id: "u4", name: "Casey Lin", email: "casey@fleetflow.io", role: "financial_analyst" },
};

export const useAppStore = create<AppState>((set) => ({
  isAuthenticated: false,
  currentUser: null,
  sidebarCollapsed: false,
  currentRole: "fleet_manager",
  login: (role) =>
    set({ isAuthenticated: true, currentUser: roleUsers[role], currentRole: role }),
  logout: () =>
    set({ isAuthenticated: false, currentUser: null }),
  setRole: (role) =>
    set({ currentRole: role, currentUser: roleUsers[role] }),
  toggleSidebar: () =>
    set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
}));
