import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { Recipe } from '../../shared/models/types';

/**
 * Component for displaying recipes shared by the restaurant.
 * This component showcases cooking instructions, ingredients,
 * and preparation methods for various dishes offered by the restaurant.
 */
@Component({
    selector: 'app-recipes',
    standalone:true,
    imports: [CommonModule, TranslateModule],
    templateUrl: './recipes.component.html',
    styleUrl: './recipes.component.scss'
})
export class RecipesComponent implements OnInit {
  /**
   * List of recipes to display
   */
  recipes: Recipe[] = [];
  
  /**
   * Currently selected recipe to display details
   */
  selectedRecipe: Recipe | null = null;
  
  /**
   * Initialize the component
   */
  ngOnInit(): void {
    // In a real application, recipes would be fetched from a service
    this.recipes = [
      {
        id: '1',
        name: 'Sample Recipe',
        description: 'A delicious sample recipe',
        ingredients: ['Ingredient 1', 'Ingredient 2'],
        instructions: ['Step 1', 'Step 2'],
        prepTime: 15,
        cookTime: 30,
        imageUrl: '/assets/images/food2.jpg',
        difficulty: 'medium'
      }
    ];
  }
  
  /**
   * Select a recipe to display details
   * 
   * @param recipe - The recipe to select
   */
  selectRecipe(recipe: Recipe): void {
    this.selectedRecipe = recipe;
  }
  
  /**
   * Clear the selected recipe
   */
  clearSelection(): void {
    this.selectedRecipe = null;
  }
  
  /**
   * Get the total time required for a recipe
   * 
   * @param recipe - The recipe to calculate time for
   * @returns Total preparation and cooking time in minutes
   */
  getTotalTime(recipe: Recipe): number {
    return recipe.prepTime + recipe.cookTime;
  }
}
