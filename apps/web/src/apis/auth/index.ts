import type { ApiResponse, LoginParams, LoginResult } from '@fullstack-template/shared';
import request from '@/utils/request';

export function getCaptcha() {
  return request.get<ApiResponse<string>, string>('/api/common/captcha');
}

export function login(data: LoginParams) {
  return request.post<ApiResponse<LoginResult>, LoginResult>('/api/auth/login', data);
}

export function logout() {
  return request.post<ApiResponse<string>, string>('/api/auth/logout');
}
