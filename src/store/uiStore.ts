import { create } from 'zustand'

interface UIState {
  sidebarOpen: boolean;
  activeWorkspace: string | null;
  setSidebarOpen: (open: boolean) => void;
  setActiveWorkspace: (id: string | null) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  activeWorkspace: null,
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  setActiveWorkspace: (activeWorkspace) => set({ activeWorkspace }),
}))