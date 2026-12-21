import { Employee } from './employee.model';

export type CreateEmployeeDto = Omit<Employee, 'id' | 'createdAt'>;

export type UpdateEmployeeDto = Partial<Omit<Employee, 'id' | 'createdAt'>>;

export type EmployeeSummary = Pick<Employee, 'id' | 'firstName' | 'lastName' | 'email'>;
