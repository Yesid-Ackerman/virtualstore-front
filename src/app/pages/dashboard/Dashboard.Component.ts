import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar.component/sidebar.component';
import { NavbarComponent } from './navbar.component/navbar.component';
import { BreadcrumbsComponent } from "./breadcrumbs.component/breadcrumbs.component";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, NavbarComponent, BreadcrumbsComponent],
  templateUrl: './Dashboard.Component.html',
  styleUrls: ['./Dashboard.Component.css']
})
export class DashboardComponent {}
