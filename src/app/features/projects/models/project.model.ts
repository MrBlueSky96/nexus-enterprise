export type ProjectStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export interface Project {
  id: number;
  name: string;
  description: string;
  status: ProjectStatus;
  startDate: string;
  endDate: string;
  budget: number;
}

export type CreateProjectDto = Omit<Project, 'id'>;

export type UpdateProjectDto = Partial<Omit<Project, 'id'>>;
