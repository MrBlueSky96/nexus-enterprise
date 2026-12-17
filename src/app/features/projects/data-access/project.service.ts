import { inject, Injectable } from '@angular/core';
import { catchError, Observable, of, throwError } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { ApiService } from '../../../api/api.service';
import {
  CreateProjectDto,
  Project,
  ProjectStatus,
  UpdateProjectDto,
} from '../models/project.model';
import { HttpErrorResponse, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private readonly api = inject(ApiService<Project>);

  private readonly apiUrl = `${environment.apiUrl}/projects`;

  private handleError(error: HttpErrorResponse) {
    console.error('Error en ProjectService:', error);

    return throwError(() => error);
  }

  getAll(): Observable<Project[]> {
    return this.api.getAll(this.apiUrl).pipe(catchError((error) => this.handleError(error)));
  }

  getById(id: number): Observable<Project> {
    return this.api.getById(this.apiUrl, id).pipe(catchError((error) => this.handleError(error)));
  }

  getByStatus(status: ProjectStatus): Observable<Project[]> {
    const params = new HttpParams().set('status', status);

    return this.api
      .getAll(this.apiUrl, params)
      .pipe(catchError((error) => this.handleError(error)));
  }

  getByFilters(status?: ProjectStatus, search?: string): Observable<Project[]> {
    let params = new HttpParams();

    if (status) {
      params = params.set('status', status);
    }

    if (search?.trim()) {
      params = params.set('search', search.trim());
    }

    return this.api
      .getAll(this.apiUrl, params)
      .pipe(catchError((error) => this.handleError(error)));
  }

  create(dto: CreateProjectDto): Observable<Project> {
    return this.api
      .create<CreateProjectDto>(this.apiUrl, dto)
      .pipe(catchError((error) => this.handleError(error)));
  }

  update(id: number, dto: UpdateProjectDto): Observable<Project> {
    return this.api
      .update<UpdateProjectDto>(this.apiUrl, id, dto)
      .pipe(catchError((error) => this.handleError(error)));
  }

  delete(id: number): Observable<void> {
    return this.api.delete(this.apiUrl, id).pipe(catchError((error) => this.handleError(error)));
  }
}
