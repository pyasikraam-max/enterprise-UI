import { Routes } from '@angular/router';

/**
 * Main application routes.
 * Defines the top-level routing configuration for the application.
 * Landing page routes are now at the root level for cleaner URLs.
 */
export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('./landingpage/landingpage.routes').then(m => m.LandingpageRoutes)
    },
    {
        path: 'pages',
        loadChildren: () => import('./pages/pages.routes').then(m => m.PagesRoutes),
    }
];
