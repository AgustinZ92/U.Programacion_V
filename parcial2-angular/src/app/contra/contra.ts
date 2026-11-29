import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-contra',
  imports: [FormsModule],
  templateUrl: './contra.html',
  styleUrl: './contra.css'
})
export class Contra {

  private authService = inject(AuthService);
  private router = inject(Router);

  passwordActual = '';
  nuevaPassword = '';
  confirmarPassword = '';
  mensaje = '';

  async cambiarPassword() {

    if (this.passwordActual === '' || this.nuevaPassword === '' || this.confirmarPassword === '') {
      this.mensaje = 'Completá todos los campos';
      return;
    }

    if (this.nuevaPassword !== this.confirmarPassword) {
      this.mensaje = 'Las contraseñas nuevas no coinciden';
      return;
    }

    if (this.nuevaPassword.length < 6) {
      this.mensaje = 'La nueva contraseña debe tener al menos 6 caracteres';
      return;
    }

    if (this.passwordActual === this.nuevaPassword) {
      this.mensaje = 'La nueva contraseña debe ser diferente a la actual';
      return;
    }

    try {

      await this.authService.cambiarPassword(
        this.passwordActual,
        this.nuevaPassword
      );

      this.mensaje = 'Contraseña cambiada correctamente';

      this.passwordActual = '';
      this.nuevaPassword = '';
      this.confirmarPassword = '';

    } catch (error: any) {

      if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password') {
        this.mensaje = 'La contraseña actual es incorrecta';
      } else if (error.code === 'auth/weak-password') {
        this.mensaje = 'La contraseña es demasiado débil';
      } else {
        this.mensaje = 'No se pudo cambiar la contraseña';
      }

    }

  }

  volver() {
    this.router.navigate(['/']);
  }

}