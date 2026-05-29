export interface DictDataOption<T = string> {
  label: string;
  value: T;
}

export type AxiosHeaders = 'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data';

export type AxiosMethod = 'get' | 'post' | 'delete' | 'put';

export type AxiosResponseType = 'arraybuffer' | 'blob' | 'document' | 'json' | 'text' | 'stream';

export interface AxiosConfig {
  params?: unknown;
  data?: unknown;
  url?: string;
  method?: AxiosMethod;
  headersType?: AxiosHeaders;
  responseType?: AxiosResponseType;
}
