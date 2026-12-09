import { Component, inject } from '@angular/core';

import { DecimalPipe } from '@angular/common';
import { EmployeeStore } from '../../../../store/employee.store';

@Component({
  selector: 'employee-list',
  standalone: true,
  templateUrl: './employee-list.html',
  imports: [DecimalPipe],
})
export class EmployeeListComponent {
  readonly store = inject(EmployeeStore);
}
