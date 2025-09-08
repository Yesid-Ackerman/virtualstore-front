import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private api: ApiService) {}

  login(payload: any): Observable<any> {
    return this.api.post<any>('login', payload);
  }

  register(payload: any): Observable<any> {
    return this.api.post<any>('register', payload);
  }

  logout(): Observable<any> {
    return this.api.post<any>('logout', {});
  }
}
