import type { RouteRecordRaw } from 'vue-router';

const customRouters: RouteRecordRaw[] = [
  {
    path: '',
    redirect: '/users',
  },
  {
    path: '/:catchAll(.*)',
    redirect: '/404',
  },
];

export default customRouters;
