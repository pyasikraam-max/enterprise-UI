import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

/**
 * Interface for application configuration
 */
export interface AppConfig {
  shopName: string;
  apiUrl: string;
  defaultLanguage: string;
  supportedLanguages: string[];
  [key: string]: any;
}

/**
 * Service for managing application configuration.
 * This service loads configuration from a JSON file and provides
 * methods to access configuration values.
 */
@Injectable({ providedIn: 'root' })
export class ConfigService {
  /**
   * Private property to store the loaded configuration
   */
  private config: AppConfig | null = null;
  
  /**
   * Subject to notify subscribers when config is loaded
   */
  private configLoaded = new BehaviorSubject<boolean>(false);
  
  /**
   * Observable that emits when the configuration is loaded
   */
  public configLoaded$ = this.configLoaded.asObservable();

  /**
   * Loads configuration from the app.config.json file
   * @returns Promise that resolves when configuration is loaded
   */
async loadConfig(): Promise<void> {
  try {
    const timestamp = new Date().getTime(); // cache-busting
    const res = await fetch(`/assets/config/app.config.json?v=${timestamp}`);

    if (!res.ok) {
      throw new Error(`Failed to load config: ${res.statusText}`);
    }

    this.config = await res.json();
    this.configLoaded.next(true);
    console.log('Configuration loaded successfully');
  } catch (error) {
    console.error('Error loading application configuration:', error);
    throw new Error('Failed to load application configuration');
  }
}


  /**
   * Gets a configuration value by key
   * @param key - The configuration key to retrieve
   * @returns The configuration value for the specified key
   */
  get<T>(key: keyof AppConfig): T {
    if (!this.config) {
      console.warn('Configuration accessed before loading, returning null');
      return null as T;
    }
    return this.config[key] as T;
  }
  
  /**
   * Checks if the configuration has been loaded
   * @returns True if configuration is loaded, false otherwise
   */
  isLoaded(): boolean {
    return !!this.config;
  }
}
