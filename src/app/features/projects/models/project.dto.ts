import { ProjectStatus } from './project.model';

export interface CreateProjectDto {
  name: string;
  description: string;
  status: ProjectStatus;
  budget: number;
}

export type UpdateProjectDto = Partial<CreateProjectDto>;

export interface ProjectResponseDto {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  budget: number;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export type ProjectListResponseDto = PaginatedResponse<ProjectResponseDto>;
