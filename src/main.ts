import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations'; // Material
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { APP_CONFIG_INITIALIZER } from './app/core/config/app-config.initializer';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes),
    provideAnimations(),          // recomendado para Angular Material
    APP_CONFIG_INITIALIZER,
  ],
}).catch(err => console.error(err));
