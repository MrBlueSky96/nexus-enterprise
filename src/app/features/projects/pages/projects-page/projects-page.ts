import { Component, OnInit, inject } from '@angular/core';

import { HttpErrorResponse } from '@angular/common/http';
import { getProjectErrorMessage } from '../../../../core/utils/project-error.util';
import { ProjectService } from '../../data-access/project.service';
import { Project, ProjectStatus } from '../../models/project.model';

@Component({
  selector: 'projects-page',
  standalone: true,
  templateUrl: './projects-page.html',
})
export class ProjectsPageComponent implements OnInit {
  private readonly projectService = inject(ProjectService);

  projects: Project[] = [];

  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.loading = true;
    this.errorMessage = '';

    this.projectService.getAll().subscribe({
      next: (projects) => {
        this.projects = projects;
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = getProjectErrorMessage(error);

        this.loading = false;
      },
    });
  }

  filterByStatus(status: ProjectStatus): void {
    this.loading = true;
    this.errorMessage = '';

    this.projectService.getByStatus(status).subscribe({
      next: (projects) => {
        this.projects = projects;
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = getProjectErrorMessage(error);

        this.loading = false;
      },
    });
  }

  showAll(): void {
    this.loadProjects();
  }
}
