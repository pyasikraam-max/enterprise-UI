import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

/**
 * Interface representing a story section
 */
export interface StorySection {
  /**
   * Title of the story section
   */
  title: string;
  
  /**
   * Content of the story section
   */
  content: string;
  
  /**
   * Optional image URL for the section
   */
  imageUrl?: string;
  
  /**
   * Alternative text for the image
   */
  imageAlt?: string;
  
  /**
   * Year or date associated with this story section
   */
  year?: string;
}

/**
 * Component for displaying the restaurant's story and history.
 * This component showcases the background, mission, and journey
 * of the restaurant through various story sections.
 */
@Component({
    selector: 'app-story',
    standalone:true,
    imports: [CommonModule, TranslateModule],
    templateUrl: './story.component.html',
    styleUrl: './story.component.scss'
})
export class StoryComponent implements OnInit {
  /**
   * Array of story sections to display
   */
  storySections: StorySection[] = [];
  
  /**
   * Main story title
   */
  mainTitle: string = 'Our Story';
  
  /**
   * Brief introduction to the story
   */
  introduction: string = 'Discover the journey that brought our restaurant to life and the passion that drives us every day.';

  /**
   * Component initialization lifecycle hook
   */
  ngOnInit(): void {
    this.loadStoryContent();
  }
  
  /**
   * Loads the story content sections
   * In a real application, this would fetch data from a service
   */
  private loadStoryContent(): void {
    this.storySections = [
      {
        title: 'The Beginning',
        content: 'Our journey started in a small kitchen with a big dream. Founded by passionate food lovers who believed that great food brings people together, our restaurant began as a humble family venture.',
        imageUrl: 'assets/images/story-beginning.jpg',
        imageAlt: 'The original kitchen where it all began',
        year: '2010'
      },
      {
        title: 'Growing Roots',
        content: 'As word spread about our authentic flavors and warm hospitality, we expanded our menu and welcomed more guests into our family. Each dish tells a story of tradition, innovation, and love for culinary arts.',
        imageUrl: 'assets/images/story-growth.jpg',
        imageAlt: 'Our expanded dining room',
        year: '2015'
      },
      {
        title: 'Community Connection',
        content: 'We became more than just a restaurant; we became a gathering place for the community. From family celebrations to casual dinners, we have been honored to be part of countless special moments.',
        imageUrl: 'assets/images/story-community.jpg',
        imageAlt: 'Happy customers enjoying their meals',
        year: '2018'
      },
      {
        title: 'Today and Beyond',
        content: 'Today, we continue to serve with the same passion and commitment that started it all. Our mission remains unchanged: to create memorable dining experiences through exceptional food, service, and atmosphere.',
        imageUrl: 'assets/images/story-today.jpg',
        imageAlt: 'Our restaurant today',
        year: '2025'
      }
    ];
  }
  
  /**
   * Handles image loading errors by providing fallback
   * 
   * @param event - The error event
   * @param section - The story section with the failed image
   */
  onImageError(event: any, section: StorySection): void {
    console.warn(`Failed to load image for story section: ${section.title}`);
    // Set a fallback image or hide the image container
    event.target.style.display = 'none';
  }
  
  /**
   * Checks if a story section has an image
   * 
   * @param section - The story section to check
   * @returns True if the section has an image URL
   */
  hasImage(section: StorySection): boolean {
    return !!(section.imageUrl && section.imageUrl.trim());
  }
  
  /**
   * Gets the CSS class for a story section based on its index
   * 
   * @param index - The index of the story section
   * @returns CSS class name for styling
   */
  getSectionClass(index: number): string {
    return index % 2 === 0 ? 'story-section-left' : 'story-section-right';
  }
}
