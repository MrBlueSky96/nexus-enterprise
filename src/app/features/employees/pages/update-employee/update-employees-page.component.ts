import { Component, inject } from '@angular/core';
import { EmployeeEditFormComponent } from '../../../forms/employee-edit-form/employee-edit-form';
import { EmployeeService } from '../../data-access/employee.service';
import { UpdateEmployeeDto } from '../../models/employee.dto';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'update-employees-page',
  standalone: true,
  imports: [EmployeeEditFormComponent],

  templateUrl: './update-employees-page.html',
})
export class EmployeesPageComponent {
  private readonly employeeService = inject(EmployeeService);

  selectedEmployee: Employee | null = null;

  updateEmployee(event: { id: number; changes: UpdateEmployeeDto }): void {
    this.employeeService.update(event.id, event.changes).subscribe({
      next: (updatedEmployee) => {
        this.selectedEmployee = updatedEmployee;
        console.log('Empleado actualizado');
      },
      error: (error) => {
        console.error('Error actualizando empleado', error);
      },
    });
  }
}
