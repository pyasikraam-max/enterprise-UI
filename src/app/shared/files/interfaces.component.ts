/**
 * Interface representing a menu item in the header navigation.
 * This defines the structure for navigation menu items throughout the application.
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

