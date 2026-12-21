import {
  Component,
  Input,
  OnChanges,
  SimpleChanges,
  Output,
  EventEmitter,
  inject,
} from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Department, Employee } from '../../employees/models/employee.model';
import { UpdateEmployeeDto } from '../../employees/models/employee.dto';
import { Role } from '../../employees/models/employee-permissions';

@Component({
  selector: 'app-employee-edit-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './employee-edit-form.html',
})
export class EmployeeEditFormComponent implements OnChanges {
  private readonly fb = inject(FormBuilder).nonNullable;

  @Input() saving = false;

  @Input({ required: true })
  employee!: Employee;

  @Output()
  save = new EventEmitter<{
    id: number;
    changes: UpdateEmployeeDto;
  }>();

  @Output()
  cancel = new EventEmitter<void>();

  readonly roles: Role[] = ['ADMIN', 'MANAGER', 'DEVELOPER', 'DESIGNER'];

  readonly departments: Department[] = ['Engineering', 'Technology'];

  readonly employeeForm = this.fb.group({
    firstName: this.fb.control('', [Validators.required, Validators.minLength(2)]),

    lastName: this.fb.control('', [Validators.required, Validators.minLength(2)]),

    email: this.fb.control('', [Validators.required, Validators.email]),

    role: this.fb.control<Role>('DEVELOPER', [Validators.required]),

    department: this.fb.control<Department>('Engineering', [Validators.required]),

    salary: this.fb.control(0, [
      Validators.required,
      Validators.min(15000),
      Validators.max(150000),
    ]),

    active: this.fb.control(true),
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['employee'] && this.employee) {
      this.loadEmployee();
    }
  }

  private loadEmployee(): void {
    this.employeeForm.patchValue({
      firstName: this.employee.firstName,
      lastName: this.employee.lastName,
      email: this.employee.email,
      role: this.employee.role,
      department: this.employee.department,
      salary: this.employee.salary,
      active: this.employee.active,
    });

    this.employeeForm.markAsPristine();
    this.employeeForm.markAsUntouched();
  }

  submit(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    if (!this.employeeForm.dirty) {
      return;
    }

    const values = this.employeeForm.getRawValue();

    // Construimos un DTO únicamente con los campos modificados.
    const changes: UpdateEmployeeDto = {};

    if (values.firstName !== this.employee.firstName) {
      changes.firstName = values.firstName;
    }

    if (values.lastName !== this.employee.lastName) {
      changes.lastName = values.lastName;
    }

    if (values.email !== this.employee.email) {
      changes.email = values.email;
    }

    if (values.role !== this.employee.role) {
      changes.role = values.role;
    }

    if (values.department !== this.employee.department) {
      changes.department = values.department;
    }

    if (values.salary !== this.employee.salary) {
      changes.salary = values.salary;
    }

    if (values.active !== this.employee.active) {
      changes.active = values.active;
    }

    if (Object.keys(changes).length === 0) {
      return;
    }

    this.save.emit({
      id: this.employee.id,
      changes,
    });
  }

  onCancel(): void {
    this.cancel.emit();
  }

  get firstName() {
    return this.employeeForm.controls.firstName;
  }

  get lastName() {
    return this.employeeForm.controls.lastName;
  }

  get email() {
    return this.employeeForm.controls.email;
  }
}
