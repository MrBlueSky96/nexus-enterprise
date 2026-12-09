export interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
  active: boolean;
}

export type EmployeeStatus = 'all' | 'active' | 'inactive';
