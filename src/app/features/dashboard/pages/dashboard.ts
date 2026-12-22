import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../employees/data-access/employee.service';
import { Employee } from '../../employees/models/employee.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent implements OnInit {
  private readonly employeeService = inject(EmployeeService);

  employees = signal<Employee[]>([]);
  loading = signal(false);
  errorMessage = signal('');

  totalEmployees = computed(() => this.employees().length);

  activeEmployees = computed(() => this.employees().filter((employee) => employee.active).length);

  inactiveEmployees = computed(
    () => this.employees().filter((employee) => !employee.active).length,
  );

  totalDepartments = computed(
    () => new Set(this.employees().map((employee) => employee.department)).size,
  );

  recentEmployees = computed(() => this.employees().slice(0, 5));

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.employeeService.getAll().subscribe({
      next: (employees) => {
        this.employees.set(employees);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('No se han podido cargar las estadísticas de empleados.');
        this.loading.set(false);
      },
    });
  }
}
