import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private employees: Employee[] = [
    {
      id: 1,
      firstName: 'Ana',
      lastName: 'García',
      email: 'anagarcia@email.com',
      salary: 32000,
      department: 'development',
      status: 'active',
      createdAt: '',
    },
    {
      id: 2,
      firstName: 'Carlos',
      lastName: 'López',
      email: 'carloslopez@email.com',
      salary: 28000,
      department: 'marketing',
      status: 'active',
      createdAt: '',
    },
    {
      id: 3,
      firstName: 'Laura',
      lastName: 'Pérez',
      email: 'lauraperez@email.com',
      salary: 35000,
      department: 'development',
      status: 'inactive',
      createdAt: '',
    },
  ];

  getEmployees(): Observable<Employee[]> {
    return of(this.employees);
  }
}
