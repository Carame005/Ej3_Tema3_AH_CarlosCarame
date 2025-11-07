import { Component, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; // <- IMPORTANTE
import { GpsService } from './services/gps';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [CommonModule]  // <- AÑADIR AQUÍ
})
export class AppComponent {
  location = signal<{ lat: number, lng: number } | null>(null);

  constructor(private gpsService: GpsService) {
    effect(() => {
      const loc = this.gpsService.location();
      this.location.set(loc);
    });
    this.gpsService.watchLocation();
  }

  refreshLocation() {
    this.gpsService.getCurrentLocation();
  }
}

