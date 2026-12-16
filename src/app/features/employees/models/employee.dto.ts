import { Employee, Department, EmployeeStatus } from './employee.model';

export type CreateEmployeeDto = Omit<Employee, 'id' | 'status'>;

export type UpdateEmployeeDto = Partial<Omit<Employee, 'id'>>;

export type EmployeeSummary = Pick<Employee, 'id' | 'firstName' | 'lastName' | 'email'>;

export interface ChangeEmployeeStatusDto {
  status: EmployeeStatus;
}
