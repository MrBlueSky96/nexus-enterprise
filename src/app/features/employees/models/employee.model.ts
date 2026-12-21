import { Role } from './employee-permissions';

// export type Department = 'Desarrollo' | 'Marketing' | 'Finanzas' | 'Recursos_Humanos';

export type Department = 'Engineering' | 'Technology';

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  salary: number;
  role: Role;
  department: Department;
  active: boolean;
  createdAt?: string;
}

export interface EmployeeFilters {
  search?: string;
  department?: Department;
  page?: number;
  limit?: number;
}
