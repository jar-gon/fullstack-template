import axios, { type AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';
import { ElMessage } from 'element-plus';
import { useAuthStore } from '@/stores';

type ResponseData = Record<string, unknown>;

const isResponseData = (data: unknown): data is ResponseData =>
  data !== null && typeof data === 'object' && !Array.isArray(data);

const getErrorMessage = (data: unknown, fallback: string) => {
  if (!isResponseData(data)) return fallback;
  const msg = data.message || data.msg;
  return typeof msg === 'string' && msg ? msg : fallback;
};

const instance = axios.create({
  baseURL: '/',
  timeout: 30000,
  // 表示跨域请求时是否需要使用凭证
  withCredentials: false,
  headers: {
    //  'X-Requested-With': 'XMLHttpRequest',
    'Content-Type': 'application/json;charset=utf-8',
  },
});

instance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore().accessToken;
    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  (response: AxiosResponse) => {
    const {
      data,
      config: { responseType },
    } = response;

    if (response.status === 204 || ['blob', 'arraybuffer', 'stream'].includes(String(responseType))) {
      return Promise.resolve(data);
    }

    if (!isResponseData(data) || !Object.prototype.hasOwnProperty.call(data, 'code')) {
      return Promise.resolve(data);
    }

    const { code } = data;
    const msg = getErrorMessage(data, '请求失败');
    if ([0, 200].includes(Number(code))) {
      return Promise.resolve(data.data);
    } else {
      ElMessage.error(msg);
      return Promise.reject(new Error(msg));
    }
  },
  async (error: AxiosError) => {
    const { response } = error;
    if (response && response.data) {
      ElMessage.error(getErrorMessage(response.data, error.message));
      return Promise.reject(error);
    }
    ElMessage.error(error.message);
    return Promise.reject(error);
  }
);

export default instance;
