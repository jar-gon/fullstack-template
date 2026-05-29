export enum Role {
  ADMIN = 'admin',
  USER = 'user',
}

export const roleOptions = [
  { label: '管理员', value: Role.ADMIN },
  { label: '普通用户', value: Role.USER },
];
