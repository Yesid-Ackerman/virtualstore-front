import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Product {
  id: number;
  name: string;
  price_sell: number;
  stock: number;
  category_id: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private api: ApiService) {}

  getAll(): Observable<Product[]> {
    return this.api.get<Product[]>('products');
  }

  getOne(id: number): Observable<Product> {
    return this.api.get<Product>(`products/${id}`);
  }

  create(payload: any): Observable<Product> {
    return this.api.post<Product>('products', payload);
  }

  update(id: number, payload: any): Observable<Product> {
    return this.api.put<Product>(`products/${id}`, payload);
  }

  delete(id: number): Observable<any> {
    return this.api.delete<any>(`products/${id}`);
  }
}
