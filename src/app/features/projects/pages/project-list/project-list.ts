import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProjectService } from '../../data-access/project.service';
import { Project, ProjectStatus } from '../../models/project.model';
import { CreateProjectComponent } from './create-project/create-project';
import { EditProjectComponent } from '../edit-project/edit-project';

@Component({
  selector: 'app-project-list',
  standalone: true,
  templateUrl: './project-list.html',
  styleUrl: './project-list.scss',
  imports: [CreateProjectComponent, EditProjectComponent],
})
export class ProjectListComponent implements OnInit {
  private readonly projectService = inject(ProjectService);

  projects = signal<Project[]>([]);
  loading = signal(false);
  errorMessage = signal('');

  searchTerm = signal('');
  selectedStatus = signal<ProjectStatus | 'ALL'>('ALL');

  showCreateForm = signal(false);

  selectedProject = signal<Project | null>(null);
  showEditForm = signal(false);

  deletingId = signal<number | null>(null);
  deleteErrorMessage = signal('');

  readonly statuses: { value: ProjectStatus; label: string }[] = [
    { value: 'PLANNING', label: 'Planificación' },
    { value: 'ACTIVE', label: 'Activo' },
    { value: 'ON_HOLD', label: 'En pausa' },
    { value: 'COMPLETED', label: 'Completado' },
    { value: 'CANCELLED', label: 'Cancelado' },
  ];

  filteredProjects = computed(() => {
    const search = this.searchTerm().toLowerCase().trim();
    const status = this.selectedStatus();

    return this.projects().filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(search) ||
        project.description.toLowerCase().includes(search);

      const matchesStatus = status === 'ALL' || project.status === status;

      return matchesSearch && matchesStatus;
    });
  });

  totalProjects = computed(() => this.projects().length);

  activeProjects = computed(() => this.projects().filter((p) => p.status === 'ACTIVE').length);

  completedProjects = computed(
    () => this.projects().filter((p) => p.status === 'COMPLETED').length,
  );

  planningProjects = computed(() => this.projects().filter((p) => p.status === 'PLANNING').length);

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.projectService.getAll().subscribe({
      next: (projects) => {
        this.projects.set(projects);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('No se pudieron cargar los proyectos.');
        this.loading.set(false);
      },
    });
  }

  getStatusLabel(status: ProjectStatus): string {
    return this.statuses.find((s) => s.value === status)?.label ?? status;
  }

  getManagerName(project: Project): string {
    if (!project.manager) return 'Sin responsable';

    return `${project.manager.firstName} ${project.manager.lastName}`;
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('es-ES');
  }

  openCreateForm(): void {
    this.showCreateForm.set(true);
  }

  closeCreateForm(): void {
    this.showCreateForm.set(false);
  }

  onProjectSaved(): void {
    this.showCreateForm.set(false);
    this.loadProjects();
  }

  openEditForm(project: Project): void {
    this.selectedProject.set(project);
    this.showEditForm.set(true);
  }

  closeEditForm(): void {
    this.showEditForm.set(false);
    this.selectedProject.set(null);
  }

  onProjectUpdated(): void {
    this.closeEditForm();
    this.loadProjects();
  }

  deleteProject(project: Project): void {
    const confirmed = confirm(`¿Estás seguro de eliminar el proyecto "${project.name}"?`);

    if (!confirmed || this.deletingId() !== null) {
      return;
    }

    this.deletingId.set(project.id);
    this.deleteErrorMessage.set('');

    this.projectService.delete(project.id).subscribe({
      next: () => {
        this.projects.update((projects) => projects.filter((p) => p.id !== project.id));

        this.deletingId.set(null);
      },
      error: () => {
        this.deleteErrorMessage.set('No se pudo eliminar el proyecto.');

        this.deletingId.set(null);
      },
    });
  }
}
