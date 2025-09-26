import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

/**
 * Service for debugging and monitoring routing in the application.
 * This service helps track navigation events and provides routing utilities.
 */
@Injectable({
  providedIn: 'root'
})
export class RoutingDebugService {

  constructor(private router: Router) {
    this.initializeRouteDebugging();
  }

  /**
   * Initializes route debugging to log navigation events
   */
  private initializeRouteDebugging(): void {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        console.log('Navigation completed to:', event.url);
      });
  }

  /**
   * Gets all available routes in the application
   * 
   * @returns Array of route configurations
   */
  getAllRoutes(): any[] {
    return this.router.config;
  }

  /**
   * Checks if a route exists
   * 
   * @param route - Route path to check
   * @returns True if route exists
   */
  routeExists(route: string): boolean {
    try {
      this.router.parseUrl(route);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Navigates to a route with error handling
   * 
   * @param route - Route to navigate to
   * @returns Promise indicating navigation success
   */
  async navigateWithErrorHandling(route: string): Promise<boolean> {
    try {
      const result = await this.router.navigateByUrl(route);
      if (result) {
        console.log(`Successfully navigated to: ${route}`);
      } else {
        console.warn(`Navigation failed to: ${route}`);
      }
      return result;
    } catch (error) {
      console.error(`Navigation error to ${route}:`, error);
      return false;
    }
  }

  /**
   * Gets the current route information
   * 
   * @returns Current route URL
   */
  getCurrentRoute(): string {
    return this.router.url;
  }

  /**
   * Gets all the available menu routes
   * 
   * @returns Array of available menu routes
   */
  getMenuRoutes(): string[] {
    return [
      '/',
      '/home',
      '/products',
      '/recipes',
      '/story',
      '/contact'
    ];
  }
}
