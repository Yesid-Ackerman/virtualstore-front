import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  credentials = {
    email: '',
    password: ''
  };

  errorMessage: string | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

// login.component.ts
login() {
  this.authService.login(this.credentials).subscribe({
    next: (res: any) => {
      console.log('✅ Login correcto', res);

      const token = res?.access_token;
      if (token) {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(res.user)); // 👈 guardamos rol
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage = 'No se recibió token desde el backend';
      }
    },
    error: (err) => {
      this.errorMessage = 'Credenciales incorrectas';
      console.error('❌ Error en login', err);
    }
  });
}



}
