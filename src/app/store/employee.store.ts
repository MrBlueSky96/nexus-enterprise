import { Injectable, computed, linkedSignal, signal } from '@angular/core';
import { Employee, EmployeeStatus } from '../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeStore {
  // 1. Fuente de verdad
  private readonly _employees = signal<Employee[]>([
    {
      id: 1,
      name: 'Ana García',
      department: 'Desarrollo',
      salary: 32000,
      active: true,
    },
    {
      id: 2,
      name: 'Carlos López',
      department: 'Marketing',
      salary: 28000,
      active: true,
    },
    {
      id: 3,
      name: 'Laura Pérez',
      department: 'Desarrollo',
      salary: 35000,
      active: false,
    },
    {
      id: 4,
      name: 'Miguel Torres',
      department: 'Finanzas',
      salary: 30000,
      active: true,
    },
  ]);

  // 2. Estado de búsqueda y filtro
  readonly search = signal('');

  readonly status = signal<EmployeeStatus>('all');

  readonly departmentFilter = signal('all');

  // 3. Exposición de solo lectura
  readonly employees = this._employees.asReadonly();

  // 4. Empleados filtrados
  readonly filteredEmployees = computed(() => {
    const employees = this.employees();

    const search = this.search().trim().toLowerCase();

    const status = this.status();

    const department = this.departmentFilter();

    return employees.filter((employee) => {
      const matchesSearch = employee.name.toLowerCase().includes(search);

      const matchesStatus =
        status === 'all' ||
        (status === 'active' && employee.active) ||
        (status === 'inactive' && !employee.active);

      const matchesDepartment = department === 'all' || employee.department === department;

      return matchesSearch && matchesStatus && matchesDepartment;
    });
  });

  // 5. Estadísticas derivadas
  readonly totalEmployees = computed(() => this.employees().length);

  readonly activeEmployees = computed(
    () => this.employees().filter((employee) => employee.active).length,
  );

  readonly inactiveEmployees = computed(
    () => this.employees().filter((employee) => !employee.active).length,
  );

  readonly totalSalary = computed(() =>
    this.employees().reduce((total, employee) => total + employee.salary, 0),
  );

  readonly averageSalary = computed(() => {
    return this.totalEmployees() > 0 ? this.totalSalary() / this.totalEmployees() : 0;
  });

  // 6. Cambiar búsqueda
  setSearch(value: string): void {
    this.search.set(value);
  }

  // 7. Cambiar filtro
  setStatus(value: EmployeeStatus): void {
    this.status.set(value);
  }

  // 8. Añadir empleado
  addEmployee(employee: Employee): void {
    this._employees.update((current) => [...current, employee]);
  }

  updateEmployee(id: number, changes: Partial<Omit<Employee, 'id'>>): void {
    this._employees.update((employees) =>
      employees.map((employee) => (employee.id === id ? { ...employee, ...changes } : employee)),
    );
  }

  // 9. Eliminar empleado
  deleteEmployee(id: number): void {
    this._employees.update((current) => current.filter((employee) => employee.id !== id));
  }

  // 10. Activar/desactivar empleado
  toggleEmployee(id: number): void {
    this._employees.update((current) =>
      current.map((employee) =>
        employee.id === id ? { ...employee, active: !employee.active } : employee,
      ),
    );
  }

  readonly selectedIds = signal<number[]>([]);

  readonly selectedCount = computed(() => this.selectedIds().length);

  toggleSelection(id: number): void {
    this.selectedIds.update((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
    );
  }

  readonly selectedEmployee = linkedSignal<Employee[], Employee | null>({
    source: this.employees,
    computation: (employees, previous) => {
      const previousId = previous?.value?.id;

      return employees.find((employee) => employee.id === previousId) ?? employees[0] ?? null;
    },
  });
}
