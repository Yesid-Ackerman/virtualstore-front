import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/Dashboard.Component';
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

export const routes: Routes = [
  // ---------- AUTH ----------
  { path: '', component: Login },
  { path: 'register', component: Register },

  { path: 'Dashboard', component: DashboardComponent },

  // ---------- CATEGORIES ----------
  { path: 'categories', component: Categories },
  { path: 'categories/:id', component: CategoryDetail },

  // ---------- PRODUCTS ----------
  { path: 'products', component: Products },
  { path: 'products/:id', component: ProductDetail },

  // ---------- SALES ----------
  { path: 'sales', component: Sales },
  { path: 'sales/:id', component: SaleDetail },
  { path: 'sales-summary', component: SalesSummary },

  // ---------- STOCK ENTRY ----------
  { path: 'stock-entry', component: StockEntry },

  // Redirect al login si la ruta no existe
  { path: '**', redirectTo: 'login' }
];
