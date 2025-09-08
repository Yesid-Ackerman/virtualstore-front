import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Sale {
  id: number;
  total: number;
  payment_method: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class SaleService {
  constructor(private api: ApiService) {}

  create(payload: any): Observable<Sale> {
    return this.api.post<Sale>('sales', payload);
  }

  getAll(): Observable<Sale[]> {
    return this.api.get<Sale[]>('sales');
  }

  getOne(id: number): Observable<Sale> {
    return this.api.get<Sale>(`sales/${id}`);
  }

  getSummary(): Observable<any> {
    return this.api.get<any>('sales-summary');
  }
}
