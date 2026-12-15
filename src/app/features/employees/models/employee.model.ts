export type EmployeeStatus = 'active' | 'inactive' | 'on-leave';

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
