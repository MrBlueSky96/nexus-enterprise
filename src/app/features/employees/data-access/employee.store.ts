// import { Injectable, computed, linkedSignal, signal } from '@angular/core';
// import { Employee, EmployeeStatus } from '../models/employee.model';

// @Injectable({
//   providedIn: 'root',
// })
// export class EmployeeStore {
//   // 1. Fuente de verdad
//   private readonly _employees = signal<Employee[]>([
//     {
//       id: '1',
//       firstName: 'Ana',
//       lastName: 'García',
//       email: 'anagarcia@email.com',
//       salary: 32000,
//       department: 'development',
//       status: 'active',
//       createdAt: '',
//     },
//     {
//       id: '2',
//       firstName: 'Carlos',
//       lastName: 'López',
//       email: 'carloslopez@email.com',
//       salary: 28000,
//       department: 'marketing',
//       status: 'active',
//       createdAt: '',
//     },
//     {
//       id: '3',
//       firstName: 'Laura',
//       lastName: 'Pérez',
//       email: 'lauraperez@email.com',
//       salary: 35000,
//       department: 'development',
//       status: 'inactive',
//       createdAt: '',
//     },
//   ]);

//   // 2. Estado de búsqueda y filtro
//   readonly search = signal('');

//   readonly status = signal<EmployeeStatus>('active');

//   readonly departmentFilter = signal('all');

//   // 3. Exposición de solo lectura
//   readonly employees = this._employees.asReadonly();

//   // 4. Empleados filtrados
//   readonly filteredEmployees = computed(() => {
//     const employees = this.employees();

//     const search = this.search().trim().toLowerCase();

//     const status = this.status();

//     const department = this.departmentFilter();

//     return employees.filter((employee) => {
//       const matchesSearch = employee.firstName.toLowerCase().includes(search);

//       const matchesStatus = status === 'active' || status === 'on-leave';

//       const matchesDepartment = department === 'all' || employee.department === department;

//       return matchesSearch && matchesStatus && matchesDepartment;
//     });
//   });

//   // 5. Estadísticas derivadas
//   readonly totalEmployees = computed(() => this.employees().length);

//   readonly activeEmployees = computed(
//     () => this.employees().filter((employee) => employee.status === 'active').length,
//   );

//   readonly inactiveEmployees = computed(
//     () => this.employees().filter((employee) => employee.status === 'inactive').length,
//   );

//   readonly totalSalary = computed(() =>
//     this.employees().reduce((total, employee) => total + employee.salary, 0),
//   );

//   readonly averageSalary = computed(() => {
//     return this.totalEmployees() > 0 ? this.totalSalary() / this.totalEmployees() : 0;
//   });

//   // 6. Cambiar búsqueda
//   setSearch(value: string): void {
//     this.search.set(value);
//   }

//   // 7. Cambiar filtro
//   setStatus(value: EmployeeStatus): void {
//     this.status.set(value);
//   }

//   // 8. Añadir empleado
//   addEmployee(employee: Employee): void {
//     this._employees.update((current) => [...current, employee]);
//   }

//   updateEmployee(id: string, changes: Partial<Omit<Employee, 'id'>>): void {
//     this._employees.update((employees) =>
//       employees.map((employee) => (employee.id === id ? { ...employee, ...changes } : employee)),
//     );
//   }

//   // 9. Eliminar empleado
//   deleteEmployee(id: string): void {
//     this._employees.update((current) => current.filter((employee) => employee.id !== id));
//   }

//   // 10. Activar/desactivar empleado
//   // toggleEmployee(id: string): void {
//   //   this._employees.update((current) =>
//   //     current.map((employee) =>
//   //       employee.id === id ? { ...employee, status: employee.status } : employee,
//   //     ),
//   //   );
//   // }

//   readonly selectedIds = signal<number[]>([]);

//   readonly selectedCount = computed(() => this.selectedIds().length);

//   toggleSelection(id: number): void {
//     this.selectedIds.update((ids) =>
//       ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
//     );
//   }

//   readonly selectedEmployee = linkedSignal<Employee[], Employee | null>({
//     source: this.employees,
//     computation: (employees, previous) => {
//       const previousId = previous?.value?.id;

//       return employees.find((employee) => employee.id === previousId) ?? employees[0] ?? null;
//     },
//   });
// }
