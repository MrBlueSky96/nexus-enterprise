import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly http = inject(HttpClient);

  get<T>(url: string, params?: HttpParams): Observable<T> {
    return this.http.get<T>(url, { params });
  }

  post<T, B>(url: string, body: B): Observable<T> {
    return this.http.post<T>(url, body);
  }

  put<T, B>(url: string, body: B): Observable<T> {
    return this.http.put<T>(url, body);
  }

  patch<T, B>(url: string, body: B): Observable<T> {
    return this.http.patch<T>(url, body);
  }

  delete<T>(url: string): Observable<T> {
    return this.http.delete<T>(url);
  }
}
