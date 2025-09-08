import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/Dashboard.Component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: '**', redirectTo: '' }
];
