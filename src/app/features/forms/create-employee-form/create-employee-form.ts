import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { CreateEmployeeDto } from '../../employees/models/employee.dto';
import { EmployeeService } from '../../employees/data-access/employee.service';
import { noWhitespaceValidator } from '../employee.validators';

@Component({
  selector: 'create-employee-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './create-employee-form.html',
})
export class CreateEmployeeFormComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly employeeService = inject(EmployeeService);

  loading = false;
  successMessage = '';
  errorMessage = '';

  createEmployeeForm = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2), noWhitespaceValidator()]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    role: ['DEVELOPER' as const, [Validators.required]],
    department: ['Engineering' as const, [Validators.required]],
    active: [true],
    salary: [30000, [Validators.required, Validators.min(15000), Validators.max(150000)]],
  });

  submit(): void {
    if (this.createEmployeeForm.invalid || this.loading) {
      this.createEmployeeForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const employee: CreateEmployeeDto = this.createEmployeeForm.getRawValue();

    this.employeeService.create(employee).subscribe({
      next: (createdEmployee) => {
        this.loading = false;
        this.successMessage = `Empleado ${createdEmployee.firstName} creado correctamente.`;

        this.createEmployeeForm.reset({
          firstName: '',
          lastName: '',
          email: '',
          role: 'DEVELOPER',
          department: 'Engineering',
          active: true,
          salary: 30000,
        });
      },

      error: (error: HttpErrorResponse) => {
        this.loading = false;

        if (error.status === 409) {
          this.errorMessage = 'Ya existe un empleado con ese email.';
        } else if (error.status === 400) {
          this.errorMessage = 'Los datos enviados no superan las validaciones del servidor.';
        } else {
          this.errorMessage = 'No se ha podido crear el empleado. Inténtalo de nuevo.';
        }

        console.error('Error creando empleado:', error);
      },
    });
  }
}
