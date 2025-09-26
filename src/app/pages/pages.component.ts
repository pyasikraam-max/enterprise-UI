import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * Container component for all pages in the application.
 * This component serves as a wrapper for page-level routes
 * and provides a router outlet for rendering child components.
 *
 * Pages typically include administrative, dashboard, or other
 * content that requires specific routing beyond the landing page.
 */
@Component({
    selector: 'app-pages',
    standalone:true,
    imports: [RouterOutlet],
    templateUrl: './pages.component.html',
    styleUrl: './pages.component.scss'
})
export class PagesComponent {
  // This component acts as a container for page routing
  // Additional page-level functionality can be added here
}
