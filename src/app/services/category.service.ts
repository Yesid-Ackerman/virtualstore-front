import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Category {
  id: number;
  name: string;
  description?: string;
}

@Injectable({ providedIn: 'root' })
export class CategoryService {
  constructor(private api: ApiService) {}

  getAll(): Observable<Category[]> {
    return this.api.get<Category[]>('categories');
  }

  getOne(id: number): Observable<Category> {
    return this.api.get<Category>(`categories/${id}`);
  }

  create(payload: any): Observable<Category> {
    return this.api.post<Category>('categories', payload);
  }

  update(id: number, payload: any): Observable<Category> {
    return this.api.put<Category>(`categories/${id}`, payload);
  }

  delete(id: number): Observable<any> {
    return this.api.delete<any>(`categories/${id}`);
  }
}
