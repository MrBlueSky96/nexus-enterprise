export type EmployeeRole = 'ADMIN' | 'MANAGER' | 'DEVELOPER' | 'DESIGNER';

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: EmployeeRole;
  department: string;
  salary: number;
  active: boolean;
}
