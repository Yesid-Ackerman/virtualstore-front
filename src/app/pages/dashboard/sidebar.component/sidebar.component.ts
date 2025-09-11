// sidebar.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MenuItem } from '../../../models/sale.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent implements OnInit {
  sidebarOpen = true;
  menuItems: MenuItem[] = [
    {
      label: 'Dashboard',
      route: '',
      icon: 'M3 12l2-2m0 0l7-7 7 7M13 5v6h6',
      roles: ['admin', 'manager', 'vendedor'] // 👈 visible a todos
    },
    {
      label: 'Productos',
      icon: 'M3 3h18v18H3V3z',
      expanded: false,
      roles: ['admin', 'manager'], // 👈 solo admin/manager
      children: [
        { label: 'Lista', route: 'products', icon: 'M4 6h16M4 10h16M4 14h16' },
        { label: 'Nuevo Producto', route: 'products/new', icon: 'M12 4v16m8-8H4' }
      ]
    },
    {
      label: 'Ventas',
      icon: 'M12 8c-1.657 0-3 1.343-3 3h6c0-1.657-1.343-3-3-3z',
      expanded: false,
      roles: ['admin', 'manager', 'vendedor'], // 👈 visible a todos
      children: [
        { label: 'Lista Ventas', route: 'sales', icon: 'M4 6h16M4 10h16' },
        { label: 'Resumen', route: 'sales-summary', icon: 'M11 11V7m0 8h2v2h-2' }
      ]
    }
  ];

  ngOnInit() {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      console.info('ℹ️ No hay usuario en localStorage aún');
      return;
    }

    try {
      const user = JSON.parse(userStr);
      const role = user?.role;
      console.log('👤 Rol detectado en Sidebar:', role);

      // Filtrar menú según roles
      this.menuItems = this.menuItems.filter(item =>
        !item.roles || item.roles.includes(role)
      );
    } catch (err) {
      console.warn('⚠️ No se pudo parsear usuario de localStorage');
    }
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  toggleExpand(item: MenuItem) {
    item.expanded = !item.expanded;
  }
}
