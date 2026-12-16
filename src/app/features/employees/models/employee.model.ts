export type EmployeeRole = 'admin' | 'manager' | 'developer';

export type EmployeeStatus = 'active' | 'inactive';

export type Department = 'development' | 'marketing' | 'finance' | 'human-resources';

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  salary: number;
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
