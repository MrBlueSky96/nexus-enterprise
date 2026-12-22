import { Project, ProjectStatus } from './project.model';

export type CreateProjectDto = {
  name: string;
  description: string;
  status?: ProjectStatus;
  startDate: string;
  endDate?: string | null;
  managerId?: number | null;
};

export type UpdateProjectDto = Partial<CreateProjectDto>;

export type ProjectSummary = Pick<Project, 'id' | 'name' | 'status' | 'startDate'>;
