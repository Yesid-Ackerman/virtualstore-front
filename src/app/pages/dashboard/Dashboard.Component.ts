import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product, ProductService } from '../../services/product.service';
import { SaleService } from '../../services/sale.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './Dashboard.Component.html',
  styleUrl: './Dashboard.Component.css'
})
export class DashboardComponent {
 products: Product[] = [];
  resumen: any;

  constructor(
    private ProductService: ProductService,
    private SaleService: SaleService
  ) {}

  ngOnInit(): void {
    this.ProductService.getAll().subscribe({
      next: (res) => this.products = res,
      error: (err) => console.error(err)
    });

    this.SaleService.getSummary().subscribe({
      next: (res) => this.resumen = res,
      error: (err) => console.error(err)
    });
  }
}
