import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';  // Ajusta la ruta según tu proyecto
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,   // 👈 Faltaba esto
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
  ) { }

  login() {
    this.authService.login(this.credentials).subscribe({
      next: (res: any) => {
        console.log('Respuesta del login:', res);

        const token = res?.access_token; // 👈 Aquí está la clave

        if (token) {
          localStorage.setItem('token', token);
          this.router.navigate(['Dashboard']);
        } else {
          this.errorMessage = 'No se recibió token desde el backend';
        }
      },
      error: (err) => {
        this.errorMessage = 'Credenciales incorrectas';
        console.error(err);
      }
    });
  }


}
