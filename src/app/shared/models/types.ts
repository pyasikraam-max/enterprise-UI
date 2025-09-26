/**
 * This file contains type definitions for the application
 */

/**
 * Interface representing a menu item in the header navigation.
 */
export interface HeaderMenu {
  /**
   * The display label for the menu item
   */
  label: string;
  
  /**
   * Text content associated with the menu item
   */
  text: string;
  
  /**
   * Optional navigation link for the menu item
   */
  link?: string;
  
  /**
   * Optional icon name to display alongside the menu item
   */
  icon?: string;
}

/**
 * Interface representing a food product
 */
export interface FoodProduct {
  /**
   * Unique identifier for the product
   */
  id: string;
  
  /**
   * Name of the product
   */
  name: string;
  
  /**
   * Description of the product
   */
  description: string;
  
  /**
   * Price of the product
   */
  price: number;
  
  /**
   * URL to the product image
   */
  imageUrl: string;
  
  /**
   * Categories the product belongs to
   */
  categories: string[];
  
  /**
   * Whether the product is available
   */
  available: boolean;
}

/**
 * Interface representing a recipe
 */
export interface Recipe {
  /**
   * Unique identifier for the recipe
   */
  id: string;
  
  /**
   * Name of the recipe
   */
  name: string;
  
  /**
   * Description of the recipe
   */
  description: string;
  
  /**
   * List of ingredients required
   */
  ingredients: string[];
  
  /**
   * Step-by-step instructions
   */
  instructions: string[];
  
  /**
   * Preparation time in minutes
   */
  prepTime: number;
  
  /**
   * Cooking time in minutes
   */
  cookTime: number;
  
  /**
   * URL to the recipe image
   */
  imageUrl: string;
  
  /**
   * Difficulty level of the recipe
   */
  difficulty: 'easy' | 'medium' | 'hard';
}

/**
 * Interface representing user information
 */
export interface User {
  /**
   * Unique identifier for the user
   */
  id: string;
  
  /**
   * User's email address
   */
  email: string;
  
  /**
   * User's display name
   */
  displayName: string;
  
  /**
   * User's preferred language
   */
  preferredLanguage?: string;
}

/**
 * Interface representing authentication credentials
 */
export interface AuthCredentials {
  /**
   * User's email address
   */
  email: string;
  
  /**
   * User's password
   */
  password: string;
}

/**
 * Interface for carousel slide data
 */
export interface CarouselSlide {
  /**
   * Image URL for the slide
   */
  imageUrl: string;
  
  /**
   * Alt text for accessibility
   */
  altText: string;
  
  /**
   * Optional title for the slide
   */
  title?: string;
  
  /**
   * Optional description for the slide
   */
  description?: string;
  
  /**
   * Optional link for the slide
   */
  link?: string;
}
