import { create } from "zustand";
import { LayoutItem, initialLayout } from "@/components/layout-intelligence/layoutData";

interface LayoutState {
  items: LayoutItem[];
  addItem: (item: LayoutItem) => void;
  removeItem: (id: string) => void;
  updateItem: (id: string, updates: Partial<LayoutItem>) => void;
}

const useLayoutStore = create<LayoutState>()((set) => ({
  items: initialLayout.items,
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  removeItem: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  updateItem: (id, updates) => set((state) => ({
    items: state.items.map((i) => (i.id === id ? { ...i, ...updates } : i)),
  })),
}));

export default useLayoutStore;
