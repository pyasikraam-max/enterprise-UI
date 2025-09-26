import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, OnInit, OnDestroy } from '@angular/core';
import { register } from 'swiper/element/bundle';
import { CarouselSlide } from '../../models/types';

// Register Swiper web components
register();

/**
 * Reusable image carousel component using Swiper.js
 * Displays a collection of images in a sliding carousel format
 * with navigation controls and automatic sliding capabilities.
 */
@Component({
    selector: 'app-image-carousel',
    standalone:true,
    imports: [CommonModule],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    templateUrl: './image-carousel.component.html',
    styleUrl: './image-carousel.component.scss'
})
export class ImageCarouselComponent implements OnInit, OnDestroy {
  /**
   * Array of slide data to display in the carousel
   */
  @Input() slides: CarouselSlide[] = [];
  
  /**
   * Whether to enable automatic sliding
   */
  @Input() autoplay: boolean = true;
  
  /**
   * Delay between automatic slides in milliseconds
   */
  @Input() autoplayDelay: number = 3000;
  
  /**
   * Whether to show navigation arrows
   */
  @Input() showNavigation: boolean = true;
  
  /**
   * Whether to show pagination dots
   */
  @Input() showPagination: boolean = true;
  
  /**
   * Whether to enable infinite loop
   */
  @Input() loop: boolean = true;
  
  /**
   * Default slides if none provided via input
   */
  private defaultSlides: CarouselSlide[] = [
    {
      imageUrl: 'assets/images/food1.jpg',
      altText: 'Delicious food item 1',
      title: 'Featured Dish 1',
      description: 'A mouth-watering specialty from our kitchen'
    },
    {
      imageUrl: 'assets/images/food2.jpg',
      altText: 'Delicious food item 2',
      title: 'Featured Dish 2', 
      description: 'Fresh ingredients prepared with love'
    },
    {
      imageUrl: 'assets/images/food3.jpg',
      altText: 'Delicious food item 3',
      title: 'Featured Dish 3',
      description: 'A culinary masterpiece for your enjoyment'
    }
  ];

  /**
   * Component initialization lifecycle hook
   */
  ngOnInit(): void {
    // Use default slides if none provided
    if (this.slides.length === 0) {
      this.slides = this.defaultSlides;
    }
    
    // Validate slide data
    this.validateSlides();
  }
  
  /**
   * Component cleanup lifecycle hook
   */
  ngOnDestroy(): void {
    // Clean up any subscriptions or intervals if needed
  }
  
  /**
   * Validates that all slides have required data
   */
  private validateSlides(): void {
    this.slides = this.slides.filter(slide => {
      if (!slide.imageUrl) {
        console.warn('Carousel slide missing imageUrl, skipping slide');
        return false;
      }
      if (!slide.altText) {
        slide.altText = 'Carousel image';
      }
      return true;
    });
    
    if (this.slides.length === 0) {
      console.error('No valid slides provided to carousel component');
    }
  }
  
  /**
   * Handles slide click events
   * 
   * @param slide - The clicked slide data
   */
  onSlideClick(slide: CarouselSlide): void {
    if (slide.link) {
      window.open(slide.link, '_blank');
    }
  }
  
  /**
   * Handles image loading errors by providing fallback
   * 
   * @param event - The error event
   * @param slide - The slide with the failed image
   */
  onImageError(event: any, slide: CarouselSlide): void {
    console.warn(`Failed to load image: ${slide.imageUrl}`);
    // Create a simple colored placeholder
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Create a gradient background
      const gradient = ctx.createLinearGradient(0, 0, 800, 400);
      gradient.addColorStop(0, '#e3f2fd');
      gradient.addColorStop(1, '#bbdefb');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 800, 400);
      
      // Add text
      ctx.fillStyle = '#666';
      ctx.font = '24px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Image not available', 400, 200);
      
      event.target.src = canvas.toDataURL();
    }
  }
  
  /**
   * TrackBy function for ngFor to improve performance
   * 
   * @param index - Index of the slide
   * @param slide - The slide object
   * @returns Unique identifier for the slide
   */
  trackBySlide(index: number, slide: CarouselSlide): string {
    return slide.imageUrl || index.toString();
  }
  
  /**
   * Gets the swiper configuration object
   * 
   * @returns Swiper configuration
   */
  getSwiperConfig(): any {
    return {
      slidesPerView: 1,
      spaceBetween: 10,
      loop: this.loop,
      autoplay: this.autoplay ? {
        delay: this.autoplayDelay,
        disableOnInteraction: false
      } : false,
      navigation: this.showNavigation ? {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      } : false,
      pagination: this.showPagination ? {
        el: '.swiper-pagination',
        clickable: true
      } : false
    };
  }
}
