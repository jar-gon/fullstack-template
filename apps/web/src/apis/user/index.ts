import type {
  ApiResponse,
  CreateUserParams,
  PageResult,
  SearchUserParams,
  UpdateUserParams,
  UserInfo,
} from '@fullstack-template/shared';
import request from '@/utils/request';

export function getUserList(data: SearchUserParams) {
  return request.post<ApiResponse<PageResult<UserInfo>>, PageResult<UserInfo>>('/api/user', data);
}

export function createUser(data: CreateUserParams) {
  return request.post<ApiResponse<boolean>, boolean>('/api/user/create', data);
}

export function updateUser(id: string, data: UpdateUserParams) {
  return request.patch<ApiResponse<boolean>, boolean>(`/api/user/${id}`, data);
}

export function deleteUser(id: string) {
  return request.delete<ApiResponse<boolean>, boolean>(`/api/user/${id}`);
}
