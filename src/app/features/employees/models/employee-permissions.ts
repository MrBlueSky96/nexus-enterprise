export type Permission =
  'READ_EMPLOYEES' | 'CREATE_EMPLOYEES' | 'UPDATE_EMPLOYEES' | 'DELETE_EMPLOYEES';

export type Role = 'ADMIN' | 'MANAGER' | 'DEVELOPER' | 'DESIGNER';

export const RolePermissions: Record<Role, Permission[]> = {
  ADMIN: ['READ_EMPLOYEES', 'CREATE_EMPLOYEES', 'UPDATE_EMPLOYEES', 'DELETE_EMPLOYEES'],

  MANAGER: ['READ_EMPLOYEES', 'CREATE_EMPLOYEES', 'UPDATE_EMPLOYEES'],

  DEVELOPER: ['READ_EMPLOYEES'],

  DESIGNER: ['READ_EMPLOYEES'],
};

export function hasPermission(role: Role, permission: Permission): boolean {
  return RolePermissions[role].includes(permission);
}
