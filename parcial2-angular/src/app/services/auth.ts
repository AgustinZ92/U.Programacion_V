import { Injectable, inject } from '@angular/core';
import {
  Auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword
} from '@angular/fire/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private auth = inject(Auth);

  login(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  registrar(email: string, password: string) {
    return createUserWithEmailAndPassword(this.auth, email, password);
  }

  logout() {
    return signOut(this.auth);
  }


async cambiarPassword(passwordActual: string, nuevaPassword: string) {
  const usuario = this.auth.currentUser;

  if(!usuario || !usuario.email){
    throw new Error('No hay usuario iniciado');
  }

  const credencial = EmailAuthProvider.credential(
    usuario.email,
    passwordActual
  );

  await reauthenticateWithCredential(usuario, credencial);

  return updatePassword(usuario, nuevaPassword);
  
}
}