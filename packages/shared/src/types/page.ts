export interface PageParams {
  pageNo: number;
  pageSize: number;
}

export interface PageResult<T> {
  dataList: T[];
  pageNo: number;
  pageSize: number;
  size?: number;
  totalPages: number;
  total: number;
  list?: T[];
}

export type PageListApiResponse<T> = import('./api').ApiResponse<PageResult<T>>;
