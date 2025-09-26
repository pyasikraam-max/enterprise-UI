import { Routes } from '@angular/router';

export const PagesRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages.component').then(m => m.PagesComponent),
        children: [
            {
                path: '',
                loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'dashboard',
                loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'about',
                loadComponent: () => import('./about/about.component').then(m => m.AboutComponent)
            }
        ]
    }

];