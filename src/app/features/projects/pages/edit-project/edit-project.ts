import { Component, inject, input, output, signal, OnInit } from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProjectService } from '../../data-access/project.service';
import { EmployeeService } from '../../../employees/data-access/employee.service';

import { Project, ProjectStatus } from '../../models/project.model';
import { UpdateProjectDto } from '../../models/project.dto';
import { Employee } from '../../../employees/models/employee.model';

@Component({
  selector: 'app-edit-project',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './edit-project.html',
  styleUrl: './edit-project.scss',
})
export class EditProjectComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly projectService = inject(ProjectService);
  private readonly employeeService = inject(EmployeeService);

  project = input.required<Project>();

  saved = output<void>();
  cancelled = output<void>();

  employees = signal<Employee[]>([]);
  loading = signal(false);
  errorMessage = signal('');

  readonly statuses: { value: ProjectStatus; label: string }[] = [
    { value: 'PLANNING', label: 'Planificación' },
    { value: 'ACTIVE', label: 'Activo' },
    { value: 'ON_HOLD', label: 'En pausa' },
    { value: 'COMPLETED', label: 'Completado' },
    { value: 'CANCELLED', label: 'Cancelado' },
  ];

  projectForm = this.fb.group({
    name: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(2)]),
    description: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(2)]),
    status: this.fb.nonNullable.control<ProjectStatus>('PLANNING'),
    startDate: this.fb.nonNullable.control('', Validators.required),
    endDate: this.fb.control<string | null>(null),
    managerId: this.fb.control<number | null>(null),
  });

  ngOnInit(): void {
    const project = this.project();

    this.projectForm.patchValue({
      name: project.name,
      description: project.description,
      status: project.status,
      startDate: project.startDate.substring(0, 10),
      endDate: project.endDate?.substring(0, 10) ?? null,
      managerId: project.managerId,
    });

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

    const value = this.projectForm.getRawValue();

    const dto: UpdateProjectDto = {
      name: value.name.trim(),
      description: value.description.trim(),
      status: value.status,
      startDate: value.startDate,
      endDate: value.endDate || null,
      managerId: value.managerId,
    };

    this.loading.set(true);
    this.errorMessage.set('');

    this.projectService.update(this.project().id, dto).subscribe({
      next: () => {
        this.loading.set(false);
        this.saved.emit();
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('No se pudo actualizar el proyecto.');
      },
    });
  }
}
