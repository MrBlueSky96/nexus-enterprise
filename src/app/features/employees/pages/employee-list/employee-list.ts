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

  ngOnInit(): void {
    this.employeeService
      .getEmployees()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (employees) => {
          this.employees = employees;
        },
        error: (error) => {
          console.error('Error al cargar empleados:', error);
        },
      });
  }
}
