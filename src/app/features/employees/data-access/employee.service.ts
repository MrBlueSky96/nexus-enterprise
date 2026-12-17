import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Employee } from '../models/employee.model';
import { CreateEmployeeDto, UpdateEmployeeDto } from '../models/employee.dto';
import { environment } from '../../../../environments/environment';
import { ApiService } from '../../../api/api.service';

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

  private readonly api = inject(ApiService<Employee>);

  private readonly apiUrl = `${environment.apiUrl}/employees`;

  getAll(): Observable<Employee[]> {
    return this.api.getAll(this.apiUrl);
  }

  getById(id: number): Observable<Employee> {
    return this.api.getById(this.apiUrl, id);
  }

  create(dto: CreateEmployeeDto): Observable<Employee> {
    return this.api.create<CreateEmployeeDto>(this.apiUrl, dto);
  }

  update(id: number, dto: UpdateEmployeeDto): Observable<Employee> {
    return this.api.update<UpdateEmployeeDto>(this.apiUrl, id, dto);
  }

  delete(id: number): Observable<void> {
    return this.api.delete(this.apiUrl, id);
  }
}
