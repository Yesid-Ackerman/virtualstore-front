import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sale } from '../models/sale.model';

@Injectable({
  providedIn: 'root'
})
export class Sales {
  private apiUrl = 'http://127.0.0.1:8000/api/sales';

  constructor(private http: HttpClient) {}

  getSales(): Observable<Sale[]> {
    return new Observable(observer => {
      this.http.get<any>(this.apiUrl).subscribe({
        next: (res) => {
          observer.next(res.data); // extraemos solo el array de ventas
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }
}
