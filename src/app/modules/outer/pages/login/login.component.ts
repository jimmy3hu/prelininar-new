import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  usuario = {
    email: '',
    password: '',
    rememberMe: false
  };

  login(): void {
    if (!this.usuario.email || !this.usuario.password) {
      alert('Por favor completa todos los campos.');
      return;
    }

    // Aquí podrías agregar lógica real con backend o autenticación JWT, etc.
    console.log('Inicio de sesión con:', this.usuario);
    alert('Inicio de sesión exitoso');
  }
}
