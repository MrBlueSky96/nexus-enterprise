import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService<T> {
  private readonly http = inject(HttpClient);

  getAll(url: string, params?: HttpParams): Observable<T[]> {
    return this.http.get<T[]>(url, { params });
  }

  getById(url: string, id: number): Observable<T> {
    return this.http.get<T>(`${url}/${id}`);
  }

  getByEmail(url: string, email: string): Observable<T> {
    const encodedEmail = encodeURIComponent(email);

    return this.http.get<T>(`${url}/email/${encodedEmail}`);
  }

  create<D extends object>(url: string, dto: D): Observable<T> {
    return this.http.post<T>(url, dto);
  }

  update<D extends object>(url: string, id: number, dto: D): Observable<T> {
    return this.http.patch<T>(`${url}/${id}`, dto);
  }

  delete(url: string, id: number): Observable<void> {
    return this.http.delete<void>(`${url}/${id}`);
  }
}
