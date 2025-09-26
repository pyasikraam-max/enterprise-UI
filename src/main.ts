/**
 * Main entry point for the Angular application.
 * This file bootstraps the application using the standalone approach
 * with the defined application configuration.
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

/**
 * Bootstrap the application with the root component and configuration.
 * This starts the Angular application and handles any bootstrap errors.
 */
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error('Application bootstrap failed:', err));
