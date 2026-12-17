import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Employee } from '../models/employee.model';
import { UpdateEmployeeDto } from '../models/employee.dto';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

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
      role: 'DEVELOPER',
      department: 'Desarrollo',
      status: 'active',
      createdAt: '',
    },
    {
      id: 2,
      firstName: 'Carlos',
      lastName: 'López',
      email: 'carloslopez@email.com',
      salary: 28000,
      role: 'ADMIN',
      department: 'Marketing',
      status: 'active',
      createdAt: '',
    },
    {
      id: 3,
      firstName: 'Laura',
      lastName: 'Pérez',
      email: 'lauraperez@email.com',
      salary: 35000,
      role: 'MANAGER',
      department: 'Finanzas',
      status: 'inactive',
      createdAt: '',
    },
  ];

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/employees`;

  getAll(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiUrl);
  }

  getById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/${id}`);
  }

  update(id: number, dto: UpdateEmployeeDto): Observable<Employee> {
    return this.http.patch<Employee>(`${this.apiUrl}/${id}`, dto);
  }
}
