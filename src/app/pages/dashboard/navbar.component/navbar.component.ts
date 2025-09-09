import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  userName = '';

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
  this.api.get<any>('me').subscribe({
    next: (res) => {
      console.log('Respuesta /me:', res);
      this.userName = res?.name || res?.user?.name || 'Usuario';
    },
    error: (err) => {
      console.error('Error en /me:', err);
      this.userName = 'Usuario';
    }
  });
}

  logout() {
    this.api.post('logout', {}).subscribe({
      next: () => {
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
      },
      error: () => {
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
      }
    });
  }
}
