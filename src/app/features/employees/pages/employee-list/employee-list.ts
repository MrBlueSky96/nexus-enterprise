import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';

import { DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';

import { EmployeeService } from '../../data-access/employee.service';
import { Employee } from '../../models/employee.model';
import { UpdateEmployeeDto } from '../../models/employee.dto';
import { EmployeeEditFormComponent } from '../employee-edit-form/employee-edit-form';
import { CreateEmployeeComponent } from '../create-employee-form/create-employee-form';

@Component({
  selector: 'employee-list',
  standalone: true,
  templateUrl: './employee-list.html',
  imports: [DecimalPipe, CreateEmployeeComponent, EmployeeEditFormComponent],
  styleUrl: './employee-list.scss',
})
export class EmployeeListComponent implements OnInit {
  private readonly employeeService = inject(EmployeeService);
  private readonly destroyRef = inject(DestroyRef);

  employees = signal<Employee[]>([]);
  loading = signal(false);
  errorMessage = signal('');
  selectedEmployee = signal<Employee | null>(null);
  showCreateForm = signal(false);
  showEditForm = signal(false);
  updating = signal(false);
  updateErrorMessage = signal('');
  updateSuccessMessage = signal('');
  deletingId = signal<number | null>(null);
  deleteErrorMessage = signal('');
  searchTerm = signal('');

  totalEmployees = computed(() => this.employees().length);
  activeEmployees = computed(() => this.employees().filter((employee) => employee.active).length);
  inactiveEmployees = computed(
    () => this.employees().filter((employee) => !employee.active).length,
  );

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.employeeService
      .getAll()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (employees) => {
          this.employees.set(employees);
        },
        error: (error) => {
          console.error('Error al cargar empleados:', error);
          this.errorMessage.set('No se pudieron cargar los empleados.');
        },
      });
  }

  editEmployee(employee: Employee): void {
    this.selectedEmployee.set(employee);
    this.showEditForm.set(true);

    this.updateErrorMessage.set('');
    this.updateSuccessMessage.set('');
  }

  updateEmployee(event: { id: number; changes: UpdateEmployeeDto }): void {
    if (this.updating()) {
      return;
    }

    this.updating.set(true);
    this.updateErrorMessage.set('');
    this.updateSuccessMessage.set('');

    this.employeeService
      .update(event.id, event.changes)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.updating.set(false)),
      )
      .subscribe({
        next: (updatedEmployee) => {
          this.employees.update((employees) =>
            employees.map((employee) =>
              employee.id === updatedEmployee.id ? updatedEmployee : employee,
            ),
          );

          this.showEditForm.set(false);
          this.selectedEmployee.set(null);

          this.updateSuccessMessage.set('Empleado actualizado correctamente.');
        },
        error: (error: HttpErrorResponse) => {
          console.error('Error al actualizar empleado:', error);

          if (error.status === 400) {
            this.updateErrorMessage.set('Los datos enviados no superan las validaciones.');
          } else if (error.status === 404) {
            this.updateErrorMessage.set('El empleado no existe.');
          } else if (error.status === 409) {
            this.updateErrorMessage.set('Conflicto al actualizar el empleado.');
          } else {
            this.updateErrorMessage.set('No se pudo actualizar el empleado.');
          }
        },
      });
  }

  openCreateForm(): void {
    this.showCreateForm.set(true);
  }

  closeCreateForm(): void {
    this.showCreateForm.set(false);
  }

  onEmployeeCreated(): void {
    this.showCreateForm.set(false);
    this.loadEmployees();
  }

  openEdit(employee: Employee): void {
    this.selectedEmployee.set(employee);
    this.showEditForm.set(true);
  }

  cancelEdit(): void {
    this.showEditForm.set(false);
    this.selectedEmployee.set(null);
    this.updateErrorMessage.set('');
  }

  deleteEmployee(id: number): void {
    if (this.deletingId() !== null) {
      return;
    }

    const confirmed = confirm('¿Estás seguro de que quieres eliminar este empleado?');

    if (!confirmed) {
      return;
    }

    this.deletingId.set(id);
    this.deleteErrorMessage.set('');

    this.employeeService
      .delete(id)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.deletingId.set(null)),
      )
      .subscribe({
        next: () => {
          this.employees.update((employees) => employees.filter((employee) => employee.id !== id));

          this.updateSuccessMessage.set('Empleado eliminado correctamente.');
        },
        error: (error) => {
          console.error('Error al eliminar empleado:', error);

          this.deleteErrorMessage.set(
            error.status === 404 ? 'El empleado ya no existe.' : 'No se pudo eliminar el empleado.',
          );
        },
      });
  }

  filteredEmployees = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();

    if (!search) {
      return this.employees();
    }

    return this.employees().filter((employee) => {
      const fullName = `${employee.firstName} ${employee.lastName}`.toLowerCase();

      return (
        fullName.includes(search) ||
        employee.email.toLowerCase().includes(search) ||
        employee.department.toLowerCase().includes(search) ||
        employee.role.toLowerCase().includes(search)
      );
    });
  });
}
