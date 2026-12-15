import { Employee, Department, EmployeeStatus } from './employee.model';

export type CreateEmployeeDto = Pick<
  Employee,
  'firstName' | 'lastName' | 'email' | 'salary' | 'department'
>;

export type UpdateEmployeeDto = Partial<CreateEmployeeDto>;

export interface ChangeEmployeeStatusDto {
  status: EmployeeStatus;
}

export interface EmployeeFilters {
  search?: string;
  department?: Department;
  status?: EmployeeStatus;
  page?: number;
  limit?: number;
}
