import { Injectable, signal } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';

@Injectable({
  providedIn: 'root'
})
export class GpsService {
  // Señal que emitirá la ubicación en tiempo real
  public location = signal<{lat: number, lng: number} | null>(null);

  constructor() {}

  // Solicitar permisos y obtener la ubicación actual
  async getCurrentLocation() {
    try {
      const permission = await Geolocation.requestPermissions();
      if (permission.location === 'granted') {
        const coordinates = await Geolocation.getCurrentPosition();
        this.location.set({ lat: coordinates.coords.latitude, lng: coordinates.coords.longitude });
      } else {
        console.warn('Permiso denegado para acceder al GPS');
      }
    } catch (error) {
      console.error('Error obteniendo la ubicación', error);
    }
  }

  // Obtener ubicación en tiempo real (watch)
  watchLocation() {
    Geolocation.watchPosition({}, (position, err) => {
      if (err) {
        console.error('Error en watchPosition', err);
        return;
      }
      if (position) {
        this.location.set({ lat: position.coords.latitude, lng: position.coords.longitude });
      }
    });
  }
}
