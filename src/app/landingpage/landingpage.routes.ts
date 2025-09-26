import { Routes } from '@angular/router';
import { LandingpageComponent } from './landingpage.component';

/**
 * Routes for the landing page section of the application.
 * Defines the routing configuration for all landing page components
 * including nested routes for various menu sections.
 */
export const LandingpageRoutes: Routes = [
    {
        path: '',
        component: LandingpageComponent,
        children: [
            {
                path: '',
                loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
            },
            {
                path: 'home',
                loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
            },
            {
                path: 'products',
                loadComponent: () => import('./products/products.component').then(m => m.ProductsComponent)
            },            
            {
                path: 'recipes',
                loadComponent: () => import('./recipes/recipes.component').then(m => m.RecipesComponent)
            },            
            {
                path: 'story',
                loadComponent: () => import('./story/story.component').then(m => m.StoryComponent)
            },
            {
                path: 'contact',
                loadComponent: () => import('./contact/contact.component').then(m => m.ContactComponent)
            }
        ]
    }
];
