import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc
} from '@angular/fire/firestore';

import { Auth } from '@angular/fire/auth';

@Injectable({
  providedIn: 'root'
})
export class FirestoreService {

  private firestore = inject(Firestore);
  private auth = inject(Auth);

  private obtenerColeccionFavoritos() {
    const usuario = this.auth.currentUser;

    if (!usuario) {
      throw new Error('No hay un usuario autenticado');
    }

    return collection(
      this.firestore,
      'usuarios',
      usuario.uid,
      'favoritos'
    );
  }

  crearPersonaje(personaje: any) {
    const favoritosRef = this.obtenerColeccionFavoritos();

    return addDoc(favoritosRef, personaje);
  }

  async obtenerPersonajes() {
    const favoritosRef = this.obtenerColeccionFavoritos();

    const snapshot = await getDocs(favoritosRef);

    return snapshot.docs.map(documento => ({
      id: documento.id,
      ...documento.data()
    }));
  }

  actualizarPersonaje(id: string, datos: any) {
    const usuario = this.auth.currentUser;

    if (!usuario) {
      throw new Error('No hay un usuario autenticado');
    }

    const personajeRef = doc(
      this.firestore,
      'usuarios',
      usuario.uid,
      'favoritos',
      id
    );

    return updateDoc(personajeRef, datos);
  }

  eliminarPersonaje(id: string) {
    const usuario = this.auth.currentUser;

    if (!usuario) {
      throw new Error('No hay un usuario autenticado');
    }

    const personajeRef = doc(
      this.firestore,
      'usuarios',
      usuario.uid,
      'favoritos',
      id
    );

    return deleteDoc(personajeRef);
  }
}