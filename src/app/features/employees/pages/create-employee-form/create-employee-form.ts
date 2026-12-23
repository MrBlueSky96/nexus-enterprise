import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { EmployeeService } from '../../data-access/employee.service';
import { CreateEmployeeDto } from '../../models/employee.dto';
import { Role } from '../../models/employee-permissions';
import { Department } from '../../models/employee.model';

@Component({
  selector: 'app-create-employee',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './create-employee-form.html',
  styleUrl: './create-employee-form.scss',
})
export class CreateEmployeeComponent {
  private readonly fb = inject(FormBuilder);
  private readonly employeeService = inject(EmployeeService);

  saved = output<void>();
  cancelled = output<void>();

  loading = signal(false);
  errorMessage = signal('');

  readonly roles: Role[] = ['ADMIN', 'MANAGER', 'DEVELOPER', 'DESIGNER'];

  readonly departments = ['Engineering', 'Technology'] as const;

  employeeForm = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    role: ['DEVELOPER' as Role, Validators.required],
    department: ['Engineering' as Department, Validators.required],
    salary: [0, [Validators.required, Validators.min(0)]],
    active: [true],
  });

  submit(): void {
    if (this.employeeForm.invalid || this.loading()) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const value = this.employeeForm.getRawValue();

    const dto: CreateEmployeeDto = {
      ...value,
      firstName: value.firstName.trim(),
      lastName: value.lastName.trim(),
      email: value.email.trim(),
    };

    this.loading.set(true);
    this.errorMessage.set('');

    this.employeeService.create(dto).subscribe({
      next: () => {
        this.loading.set(false);
        this.saved.emit();
      },
      error: (error) => {
        this.loading.set(false);

        if (error.status === 409) {
          this.errorMessage.set('Ya existe un empleado con ese correo.');
        } else if (error.status === 400) {
          this.errorMessage.set('Revisa los datos introducidos.');
        } else {
          this.errorMessage.set('No se pudo crear el empleado.');
        }
      },
    });
  }
}
