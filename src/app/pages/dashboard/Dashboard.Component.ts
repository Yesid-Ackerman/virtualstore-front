import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './Dashboard.Component.html',
  styleUrls: ['./Dashboard.Component.css']
})
export class DashboardComponent implements OnInit {
  products: any[] = [];
  resumen: any = null;

  constructor(private api: ApiService) {}

  ngOnInit() {
    // Cargar productos
    this.api.get<any>('products').subscribe({
      next: (res) => {
        this.products = res; // 👈 porque tu ApiService ya hace `res.data`
        console.log('Productos:', this.products);
      },
      error: (err) => {
        console.error('Error al obtener productos:', err);
      }
    });

    // Cargar resumen de ventas
    this.api.get<any>('sales-summary').subscribe({
      next: (res) => {
        this.resumen = res;
        console.log('Resumen:', this.resumen);
      },
      error: (err) => {
        console.error('Error al obtener resumen:', err);
      }
    });
  }
}
