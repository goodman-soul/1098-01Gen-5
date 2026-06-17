import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Category, AppState } from '@/types';

const MAX_COMPARE_ITEMS = 4;

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      compareList: [],
      favorites: [],
      currentCategory: 'all',

      addToCompare: (productId: string) => {
        const { compareList } = get();
        if (compareList.length >= MAX_COMPARE_ITEMS) {
          return;
        }
        if (!compareList.includes(productId)) {
          set({ compareList: [...compareList, productId] });
        }
      },

      removeFromCompare: (productId: string) => {
        const { compareList } = get();
        set({ compareList: compareList.filter(id => id !== productId) });
      },

      toggleFavorite: (productId: string) => {
        const { favorites } = get();
        if (favorites.includes(productId)) {
          set({ favorites: favorites.filter(id => id !== productId) });
        } else {
          set({ favorites: [...favorites, productId] });
        }
      },

      setCurrentCategory: (category: Category | 'all') => {
        set({ currentCategory: category });
      },

      clearCompare: () => {
        set({ compareList: [] });
      },
    }),
    {
      name: 'kitchen-appliance-storage',
      partialize: (state) => ({
        compareList: state.compareList,
        favorites: state.favorites,
      }),
    }
  )
);
