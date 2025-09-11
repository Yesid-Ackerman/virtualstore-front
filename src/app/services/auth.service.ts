import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private api: ApiService) {}

  login(credentials: any): Observable<any> {
    return this.api.post<any>('login', credentials).pipe(
      tap((res) => {
        localStorage.setItem('token', res.access_token); // ✅ solo token
      })
    );
  }

  logout(): Observable<any> {
    return this.api.post<any>('logout', {});
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}
