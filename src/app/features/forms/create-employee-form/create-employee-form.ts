import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CreateEmployeeDto } from '../../employees/models/employee.dto';
import { noWhitespaceValidator } from '../employee.validators';

@Component({
  selector: 'create-employee-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './create-employee-form.html',
})
export class CreateEmployeeFormComponent {
  private fb = inject(NonNullableFormBuilder);

  createEmployeeForm = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2), noWhitespaceValidator()]],

    lastName: ['', [Validators.required, Validators.minLength(2)]],

    email: ['', [Validators.required, Validators.email]],

    role: ['DEVELOPER' as const, [Validators.required]],

    department: ['Engineering' as const, [Validators.required]],

    active: [true, [Validators.required]],

    salary: [30000, [Validators.required, Validators.min(15000), Validators.max(150000)]],
  });

  submit(): void {
    if (this.createEmployeeForm.invalid) {
      this.createEmployeeForm.markAllAsTouched();
      return;
    }

    const employee: CreateEmployeeDto = this.createEmployeeForm.getRawValue();

    console.log('Empleado:', employee);
  }
}
