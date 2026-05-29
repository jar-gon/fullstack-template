import type { Role } from '../constants/role';

export interface LoginParams {
  account: string;
  password: string;
  captcha: string;
}

export interface LoginResult {
  accessToken: string;
  user: {
    id: string;
    account: string;
    role: Role;
  };
}
