import { Sale } from './models/sale.model';
import { Component, OnInit } from '@angular/core';
import { Sales } from './services/sales';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  salesList: Sale[] = [];

  constructor(private salesService: Sales) {}

  ngOnInit() {
    this.salesService.getSales().subscribe({
      next: (data: Sale[]) => this.salesList = data,
      error: (err) => console.error(err)
    });
  }
}
