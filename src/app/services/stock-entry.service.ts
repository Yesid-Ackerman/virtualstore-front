import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class StockEntryService {
  constructor(private api: ApiService) {}

  create(payload: any): Observable<any> {
    return this.api.post<any>('stock-entry', payload);
  }
}
