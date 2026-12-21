import { Routes } from '@angular/router';

import { ProjectsPageComponent } from './features/projects/pages/projects-page/projects-page';

import { EmployeeListComponent } from './features/employees/pages/employee-list/employee-list';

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
    path: 'projects',
    component: ProjectsPageComponent,
  },
];
