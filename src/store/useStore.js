import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: (userData) => set({ user: userData, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      updateUser: (data) => set({ user: { ...get().user, ...data } }),
    }),
    { name: 'animex-auth' }
  )
);

export const useListStore = create(
  persist(
    (set, get) => ({
      myList: [],
      watchHistory: [],
      continueWatching: [],

      addToList: (anime) => {
        const exists = get().myList.find(a => a.mal_id === anime.mal_id);
        if (!exists) {
          set({ myList: [anime, ...get().myList] });
          return true;
        }
        return false;
      },

      removeFromList: (malId) => {
        set({ myList: get().myList.filter(a => a.mal_id !== malId) });
      },

      isInList: (malId) => get().myList.some(a => a.mal_id === malId),

      addToHistory: (anime) => {
        const filtered = get().watchHistory.filter(a => a.mal_id !== anime.mal_id);
        set({ watchHistory: [{ ...anime, watchedAt: new Date().toISOString() }, ...filtered].slice(0, 20) });
      },

      addContinueWatching: (anime, episode, progress) => {
        const filtered = get().continueWatching.filter(a => a.mal_id !== anime.mal_id);
        set({
          continueWatching: [{
            ...anime,
            currentEpisode: episode,
            progress,
            updatedAt: new Date().toISOString()
          }, ...filtered].slice(0, 10)
        });
      },

      updateProgress: (malId, episode, progress) => {
        const updated = get().continueWatching.map(a =>
          a.mal_id === malId ? { ...a, currentEpisode: episode, progress, updatedAt: new Date().toISOString() } : a
        );
        set({ continueWatching: updated });
      },
    }),
    { name: 'animex-lists' }
  )
);

export const useUIStore = create((set) => ({
  searchOpen: false,
  authModalOpen: false,
  authMode: 'login',
  notification: null,
  setSearchOpen: (v) => set({ searchOpen: v }),
  setAuthModalOpen: (v, mode = 'login') => set({ authModalOpen: v, authMode: mode }),
  showNotification: (message, type = 'success') => {
    set({ notification: { message, type, id: Date.now() } });
    setTimeout(() => set({ notification: null }), 3500);
  },
}));
