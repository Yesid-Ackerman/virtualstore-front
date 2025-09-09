import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

interface ApiResponse<T> {
  success?: boolean;
  message?: string;
  data?: T;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  get<T>(endpoint: string): Observable<T> {
    return this.http
      .get<ApiResponse<T> | T>(`${this.baseUrl}/${endpoint}`, {
        headers: this.getAuthHeaders()
      })
      .pipe(
        map((res: any) => res.data ?? res) // 👈 si existe `data` devuelve eso, si no el objeto completo
      );
  }

  post<T>(endpoint: string, body: any): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, body, {
      headers: this.getAuthHeaders()
    });
  }

  put<T>(endpoint: string, body: any): Observable<T> {
    return this.http
      .put<ApiResponse<T>>(`${this.baseUrl}/${endpoint}`, body, {
        headers: this.getAuthHeaders()
      })
      .pipe(map(res => res.data ?? (res as any)));
  }

  delete<T>(endpoint: string): Observable<T> {
    return this.http
      .delete<ApiResponse<T>>(`${this.baseUrl}/${endpoint}`, {
        headers: this.getAuthHeaders()
      })
      .pipe(map(res => res.data ?? (res as any)));
  }
}
