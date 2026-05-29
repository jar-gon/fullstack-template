import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router';
import { routes } from 'vue-router/auto-routes';
import { Role } from '@fullstack-template/shared';
import { isHistory } from '@/utils/env';
import { useAuthStore } from '@/stores';
import customRouters from './custom';

const createHistory = isHistory() ? createWebHistory : createWebHashHistory;

const router = createRouter({
  history: createHistory(import.meta.env.BASE_URL),
  routes: [...customRouters, ...routes],
});

router.beforeEach(to => {
  const authStore = useAuthStore();
  if (to.path === '/login') {
    return authStore.isLogin ? '/users' : true;
  }
  if (!authStore.isLogin) {
    return '/login';
  }
  if (to.path.startsWith('/users') && authStore.role !== Role.ADMIN) {
    return '/home';
  }
  return true;
});

export default router;
