import { Routes } from '@angular/router';
import { ProjectsPageComponent } from './features/projects/pages/projects-page/projects-page';
import { EmployeeListComponent } from './features/employees/pages/employee-list/employee-list';
import { CreateEmployeeFormComponent } from './features/forms/create-employee-form/create-employee-form';
import { EmployeeEditFormComponent } from './features/forms/employee-edit-form/employee-edit-form';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'employees',
    pathMatch: 'full',
  },
  {
    path: 'employees',
    component: EmployeeListComponent,
  },
  {
    path: 'create-employee',
    component: CreateEmployeeFormComponent,
  },
  {
    path: 'update-employee',
    component: EmployeeEditFormComponent,
  },
  {
    path: 'projects',
    component: ProjectsPageComponent,
  },
];
