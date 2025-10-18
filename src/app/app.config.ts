import { APP_INITIALIZER, ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { LandingpageRoutes } from './landingpage/landingpage.routes';
import { PagesRoutes } from './pages/pages.routes';
import { ConfigService } from './shared/services/config.service';
import { authInterceptor } from './shared/interceptors/auth.interceptor';
import { pendingRequestsInterceptor$ } from 'ng-http-loader';
import { cartReducer } from './state/cart/cart.reducer';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';

/**
 * Factory function for creating the HTTP loader for translations.
 * This loader fetches translation files from the assets/i18n directory.
 * 
 * @param http - The HttpClient instance for making HTTP requests
 * @returns TranslateHttpLoader instance configured for the application
 */
export function HttpLoaderFactory(http: HttpClient): TranslateHttpLoader {
  const timestamp = new Date().getTime();
  return new TranslateHttpLoader(http, `./assets/i18n/`, `.json?v=${timestamp}`);
}

/**
 * Factory function for initializing the application configuration.
 * This ensures the configuration is loaded before the application starts.
 * 
 * @param configService - The configuration service instance
 * @returns Function that returns a Promise for the initialization
 */
export function initializeApplication(configService: ConfigService): () => Promise<void> {
  return () => configService.loadConfig();
}

/**
 * Main application configuration object.
 * Defines all providers and services needed for the application to run.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter([...routes, ...LandingpageRoutes, ...PagesRoutes]),
    provideAnimationsAsync(),
    provideStore({ cart: cartReducer}),
    // provideEffects([CartEffects]),
    provideAnimationsAsync(),
    provideHttpClient(
    withInterceptors([authInterceptor,pendingRequestsInterceptor$])
    ),
    importProvidersFrom(
      TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useFactory: HttpLoaderFactory,
          deps: [HttpClient]
        }
      })
    ),
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApplication,
      deps: [ConfigService],
      multi: true
    }
  ]
};
