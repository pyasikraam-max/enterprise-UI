/**
 * Development environment configuration.
 * This file contains environment-specific settings for development builds.
 */

export const environment = {
  /**
   * Flag indicating if this is a production environment
   */
  production: false,
  
  /**
   * API base URL for development
   */
  apiUrl: 'https://37ugj4jt0h.execute-api.ap-south-1.amazonaws.com/dev/dev',
  s3Url: 'https://productsbucket01.s3.ap-south-1.amazonaws.com',
  
  /**
   * Application name
   */
  appName: 'Food Restaurant Dev',
  
  /**
   * Default language for the application
   */
  defaultLanguage: 'en',
  
  /**
   * Supported languages
   */
  supportedLanguages: ['en', 'fr', 'tn'],
  
  /**
   * Feature flags for development
   */
  features: {
    enableAnalytics: false,
    enableLogging: true,
    enableDebugMode: true,
    enableMockData: true
  },
  
  /**
   * Configuration service settings
   */
  config: {
    loadFromServer: false,
    fallbackConfig: {
      shopName: 'Development Restaurant',
      contactEmail: 'dev@restaurant.com',
      contactPhone: '+1-555-0123'
    }
  }
};
