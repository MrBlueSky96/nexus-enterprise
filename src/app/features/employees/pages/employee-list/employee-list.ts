import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { EmployeeService } from '../../data-access/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'employee-list',
  standalone: true,
  templateUrl: './employee-list.html',
  imports: [DecimalPipe],
})
export class EmployeeListComponent implements OnInit {
  private employeeService = inject(EmployeeService);
  private destroyRef = inject(DestroyRef);

  employees: Employee[] = [];

  loading = false;

  errorMessage = '';

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    console.log(this.employees);
    this.loading = true;
    this.employeeService
      .getAll()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (employees) => {
          this.employees = employees;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error al cargar empleados:', error);
          this.errorMessage = 'No se pudieron cargar los empleados.';
          this.loading = false;
        },
      });
  }
}
