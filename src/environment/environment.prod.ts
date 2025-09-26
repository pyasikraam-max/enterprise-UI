/**
 * Production environment configuration.
 * This file contains environment-specific settings for production builds.
 */

export const environment = {
  /**
   * Flag indicating if this is a production environment
   */
  production: true,
  
  /**
   * API base URL for production
   */
  apiUrl: 'https://api.foodrestaurant.com/v1',
  
  /**
   * Application name
   */
  appName: 'Food Restaurant',
  
  /**
   * Default language for the application
   */
  defaultLanguage: 'en',
  
  /**
   * Supported languages
   */
  supportedLanguages: ['en', 'fr', 'tn'],
  
  /**
   * Feature flags for production
   */
  features: {
    enableAnalytics: true,
    enableLogging: false,
    enableDebugMode: false,
    enableMockData: false
  },
  
  /**
   * Configuration service settings
   */
  config: {
    loadFromServer: true,
    fallbackConfig: {
      shopName: 'Fine Dining Restaurant',
      contactEmail: 'contact@restaurant.com',
      contactPhone: '+1-555-FOOD'
    }
  }
};
