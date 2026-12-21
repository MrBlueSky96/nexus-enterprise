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
  private readonly api = inject(ApiService<Employee>);

  private readonly apiUrl = `${environment.apiUrl}/employees`;

  getAll(): Observable<Employee[]> {
    return this.api.getAll(this.apiUrl);
  }

  getById(id: number): Observable<Employee> {
    return this.api.getById(this.apiUrl, id);
  }

  getByEmail(email: string): Observable<Employee> {
    return this.api.getByEmail(this.apiUrl, email);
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
