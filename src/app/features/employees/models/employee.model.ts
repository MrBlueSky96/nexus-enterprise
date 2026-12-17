import { Role } from './employee-permissions';

export type EmployeeStatus = 'active' | 'inactive';

export type Department = 'Desarrollo' | 'Marketing' | 'Finanzas' | 'Recursos_Humanos';

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  salary: number;
  role: Role;
  department: Department;
  status: EmployeeStatus;
  createdAt?: string;
}

export interface EmployeeFilters {
  search?: string;
  department?: Department;
  status?: EmployeeStatus;
  page?: number;
  limit?: number;
}
