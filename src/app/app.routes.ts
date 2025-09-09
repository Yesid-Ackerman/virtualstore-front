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

export const routes: Routes = [
  // ---------- AUTH ----------
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  // ---------- DASHBOARD ----------
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],   // ✅ protege todo el dashboard
    data: { breadcrumb: 'Dashboard' },
    children: [
      // ---------- HOME DEL DASHBOARD ----------
      { path: '', component: DashboardHomeComponent, data: { breadcrumb: 'Inicio' } },

      // ---------- CATEGORIES ----------
      { path: 'categories', component: Categories, data: { breadcrumb: 'Categorías' } },
      { path: 'categories/:id', component: CategoryDetail, data: { breadcrumb: 'Detalle Categoría' } },

      // ---------- PRODUCTS ----------
      { path: 'products', component: Products, data: { breadcrumb: 'Productos' } },
      { path: 'products/:id', component: ProductDetail, data: { breadcrumb: 'Detalle Producto' } },

      // ---------- SALES ----------
      { path: 'sales', component: Sales, data: { breadcrumb: 'Ventas' } },
      { path: 'sales/:id', component: SaleDetail, data: { breadcrumb: 'Detalle Venta' } },
      { path: 'sales-summary', component: SalesSummary, data: { breadcrumb: 'Resumen Ventas' } },

      // ---------- STOCK ENTRY ----------
      { path: 'stock-entry', component: StockEntry, data: { breadcrumb: 'Entrada de Stock' } },
    ]
  },

  // ---------- DEFAULT & 404 ----------
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }, // ✅ si no hay ruta, redirige al dashboard (AuthGuard decide si login o no)
  { path: '**', redirectTo: 'login' }
];
