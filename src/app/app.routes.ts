import { Routes } from '@angular/router';
import { Login } from './pages/auth/login/login';
import { Register } from './pages/auth/register/register';
import { Categories } from './pages/categories/categories/categories';
import { CategoryDetail } from './pages/categories/category-detail/category-detail';
import { Products } from './pages/products/products/products';
import { ProductDetail } from './pages/products/product-detail/product-detail';
import { Sales } from './pages/sales/sales/sales';
import { SaleDetail } from './pages/sales/sale-detail/sale-detail';
import { SalesSummary } from './pages/sales/sales-summary/sales-summary';
import { StockEntry } from './pages/stock-entry/stock-entry/stock-entry';
import { DashboardComponent } from './pages/dashboard/Dashboard.Component';
import { DashboardHomeComponent } from './pages/dashboard/dashboard-home.component/dashboard-home.component';
import { AuthGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard], // 👈 sigue validando token
    data: { breadcrumb: 'Dashboard' },
    children: [
      { path: '', component: DashboardHomeComponent, data: { breadcrumb: 'Inicio' } },

      // ---------- CATEGORIES (solo admin y manager) ----------
      { path: 'categories', component: Categories, canActivate: [roleGuard], data: { breadcrumb: 'Categorías', roles: ['admin', 'manager'] } },
      { path: 'categories/:id', component: CategoryDetail, canActivate: [roleGuard], data: { breadcrumb: 'Detalle Categoría', roles: ['admin', 'manager'] } },

      // ---------- PRODUCTS (admin, manager, vendedor) ----------
      { path: 'products', component: Products, canActivate: [roleGuard], data: { breadcrumb: 'Productos', roles: ['admin', 'manager', 'vendedor'] } },
      { path: 'products/:id', component: ProductDetail, canActivate: [roleGuard], data: { breadcrumb: 'Detalle Producto', roles: ['admin', 'manager', 'vendedor'] } },

      // ---------- SALES (admin y vendedor) ----------
      { path: 'sales', component: Sales, canActivate: [roleGuard], data: { breadcrumb: 'Ventas', roles: ['admin', 'vendedor'] } },
      { path: 'sales/:id', component: SaleDetail, canActivate: [roleGuard], data: { breadcrumb: 'Detalle Venta', roles: ['admin', 'vendedor'] } },
      { path: 'sales-summary', component: SalesSummary, canActivate: [roleGuard], data: { breadcrumb: 'Resumen Ventas', roles: ['admin', 'manager'] } },

      // ---------- STOCK ENTRY (solo admin) ----------
      { path: 'stock-entry', component: StockEntry, canActivate: [roleGuard], data: { breadcrumb: 'Entrada de Stock', roles: ['admin'] } },
    ]
  },

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];
