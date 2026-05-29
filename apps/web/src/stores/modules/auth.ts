import { defineStore } from 'pinia';
import type { Role } from '@fullstack-template/shared';

type UserState = {
  id: string;
  account: string;
  role: Role;
};

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: '',
    user: null as UserState | null,
  }),
  getters: {
    isLogin: state => Boolean(state.accessToken),
    role: state => state.user?.role,
  },
  actions: {
    setAuth(accessToken: string, user: UserState) {
      this.accessToken = accessToken;
      this.user = user;
    },
    clearAuth() {
      this.accessToken = '';
      this.user = null;
    },
  },
  persist: true,
});
