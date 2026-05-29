import type { ApiResponse } from '@fullstack-template/shared';
import request from '@/utils/request';
import type { SupplierOption, SupplierQueryParams } from './types';

export const querySupplierList = async (params?: SupplierQueryParams): Promise<SupplierOption[]> => {
  return request<ApiResponse<SupplierOption[]>, SupplierOption[]>({
    url: '/api/sale-market/supplierOption/list',
    method: 'post',
    data: { ...params },
  });
};

export * from './types';
