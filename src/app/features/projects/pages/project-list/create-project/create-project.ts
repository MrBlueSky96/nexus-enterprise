import { Component, inject, OnInit, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProjectService } from '../../../data-access/project.service';
import { CreateProjectDto } from '../../../models/project.dto';
import { ProjectStatus } from '../../../models/project.model';
import { EmployeeService } from '../../../../employees/data-access/employee.service';
import { Employee } from '../../../../employees/models/employee.model';

@Component({
  selector: 'app-create-project',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './create-project.html',
  styleUrl: './create-project.scss',
})
export class CreateProjectComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly projectService = inject(ProjectService);
  private readonly employeeService = inject(EmployeeService);

  saved = output<void>();
  cancelled = output<void>();

  loading = signal(false);
  errorMessage = signal('');

  employees = signal<Employee[]>([]);

  readonly statuses: { value: ProjectStatus; label: string }[] = [
    { value: 'PLANNING', label: 'Planificación' },
    { value: 'ACTIVE', label: 'Activo' },
    { value: 'ON_HOLD', label: 'En pausa' },
    { value: 'COMPLETED', label: 'Completado' },
    { value: 'CANCELLED', label: 'Cancelado' },
  ];

  projectForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    description: ['', [Validators.required, Validators.minLength(2)]],
    status: ['PLANNING' as ProjectStatus, Validators.required],
    startDate: ['', Validators.required],
    endDate: [''],
    managerId: this.fb.control<number | null>(null),
  });

  ngOnInit(): void {
    this.employeeService.getAll().subscribe({
      next: (employees) => this.employees.set(employees),
      error: () => this.errorMessage.set('No se pudieron cargar los empleados.'),
    });
  }

  submit(): void {
    if (this.projectForm.invalid || this.loading()) {
      this.projectForm.markAllAsTouched();
      return;
    }

    const formValue = this.projectForm.getRawValue();

    const dto: CreateProjectDto = {
      name: formValue.name.trim(),
      description: formValue.description.trim(),
      status: formValue.status,
      startDate: formValue.startDate,
      ...(formValue.endDate && { endDate: formValue.endDate }),
      ...(formValue.managerId !== null && {
        managerId: formValue.managerId,
      }),
    };

    this.loading.set(true);
    this.errorMessage.set('');

    this.projectService.create(dto).subscribe({
      next: () => {
        this.loading.set(false);
        this.saved.emit();
      },
      error: (error) => {
        this.loading.set(false);

        if (error.status === 400) {
          this.errorMessage.set('Revisa los datos introducidos.');
        } else {
          this.errorMessage.set('No se pudo crear el proyecto.');
        }
      },
    });
  }
}
