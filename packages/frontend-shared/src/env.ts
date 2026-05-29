export const isDev = (): boolean => import.meta.env.DEV;

export const isProd = (): boolean => import.meta.env.PROD;

export const isHistory = (): boolean => import.meta.env.VITE_ROUTER_HISTORY !== 'hash';
