import { Routes } from '@angular/router';
import { ProjectsPageComponent } from './features/projects/pages/projects-page/projects-page';
import { EmployeeListComponent } from './features/employees/pages/employee-list/employee-list';
import { CreateEmployeeFormComponent } from './features/forms/create-employee-form/create-employee-form';
import { EmployeeEditFormComponent } from './features/forms/employee-edit-form/employee-edit-form';
import { HomeComponent } from './features/home/pages/home';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout';

// export const routes: Routes = [
//   {
//     path: '',
//     component: HomeComponent,
//   },
//   {
//     path: 'employees',
//     component: EmployeeListComponent,
//   },
//   // {
//   //   path: 'create-employee',
//   //   component: CreateEmployeeFormComponent,
//   // },
//   // {
//   //   path: 'update-employee',
//   //   component: EmployeeEditFormComponent,
//   // },
//   {
//     path: 'projects',
//     component: ProjectsPageComponent,
//   },
//   {
//     path: '**',
//     redirectTo: '',
//   },
// ];

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard').then((m) => m.DashboardComponent),
      },
      {
        path: 'employees',
        loadComponent: () =>
          import('./features/employees/pages/employee-list/employee-list').then(
            (m) => m.EmployeeListComponent,
          ),
      },
      {
        path: 'projects',
        loadComponent: () =>
          import('./features/projects/pages/projects-page/projects-page').then(
            (m) => m.ProjectsPageComponent,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
