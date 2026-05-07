import { defineStore } from 'pinia'
import type { User } from '@/types/blog'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as User | null,
    loading: false,
    error: null as string | null,
    isLoggedIn: false
  }),
  getters: {
    currentUser: (state) => state.user,
    isAdmin: (state) => state.user?.role === 1
  },
  actions: {
    setUser(u: User) {
      this.user = u;
      this.isLoggedIn = true;
    },
    clearUser() {
      this.user = null;
      this.isLoggedIn = false;
    }
  }
});
