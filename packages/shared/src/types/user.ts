import type { Role } from '../constants/role';
import type { PageParams } from './page';

export interface UserInfo {
  id: string;
  account: string;
  role: Role;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUserParams {
  account: string;
  password: string;
  role?: Role;
}

export interface UpdateUserParams {
  account?: string;
  role?: Role;
}

export interface SearchUserParams extends PageParams {
  account?: string;
}
