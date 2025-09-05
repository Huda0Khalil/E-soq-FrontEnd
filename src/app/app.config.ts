import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { providePrimeNG } from 'primeng/config';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'; // add this
import Aura from '@primeng/themes/aura'; // add this

export const appConfig: ApplicationConfig = {
  providers: [ 
    provideHttpClient(),
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideClientHydration(withEventReplay()),
    provideAnimationsAsync(),  // add this

    providePrimeNG({
            theme: {
                preset: Aura // Use the string name of the preset, or import Aura if available
            }
        }),
    provideRouter(routes),
  ]
};

console.log('PrimeNG configuration loaded');
