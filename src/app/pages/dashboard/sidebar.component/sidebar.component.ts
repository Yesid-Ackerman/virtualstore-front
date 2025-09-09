import { MenuItem } from './../../../models/sale.model';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';



@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent {
   sidebarOpen = true;

  menuItems: MenuItem[] = [
    {
      label: 'Dashboard',
      route: '',
      icon: 'M3 12l2-2m0 0l7-7 7 7M13 5v6h6'
    },
    {
      label: 'Productos',
      icon: 'M3 3h18v18H3V3z',
      expanded: false,
      children: [
        { label: 'Lista', route: 'products', icon: 'M4 6h16M4 10h16M4 14h16' },
        { label: 'Nuevo Producto', route: 'products/new', icon: 'M12 4v16m8-8H4' }
      ]
    },
    {
      label: 'Ventas',
      icon: 'M12 8c-1.657 0-3 1.343-3 3h6c0-1.657-1.343-3-3-3z',
      expanded: false,
      children: [
        { label: 'Lista Ventas', route: 'sales', icon: 'M4 6h16M4 10h16' },
        { label: 'Resumen', route: 'sales-summary', icon: 'M11 11V7m0 8h2v2h-2' }
      ]
    }
  ];

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  toggleExpand(item: MenuItem) {
    item.expanded = !item.expanded;
  }
}
