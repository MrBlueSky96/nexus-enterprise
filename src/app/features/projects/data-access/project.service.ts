import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from '../../../api/api.service';
import { environment } from '../../../../environments/environment';

import { Project } from '../models/project.model';
import { CreateProjectDto, UpdateProjectDto } from '../models/project.dto';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private readonly api = inject(ApiService<Project>);
  private readonly apiUrl = `${environment.apiUrl}/projects`;

  getAll(): Observable<Project[]> {
    return this.api.getAll(this.apiUrl);
  }

  getById(id: number): Observable<Project> {
    return this.api.getById(this.apiUrl, id);
  }

  create(dto: CreateProjectDto): Observable<Project> {
    return this.api.create<CreateProjectDto>(this.apiUrl, dto);
  }

  update(id: number, dto: UpdateProjectDto): Observable<Project> {
    return this.api.update<UpdateProjectDto>(this.apiUrl, id, dto);
  }

  delete(id: number): Observable<void> {
    return this.api.delete(this.apiUrl, id);
  }
}
