import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, OnInit, OnDestroy, Renderer2, ElementRef, ViewChild } from '@angular/core';
import { CarouselSlide } from '../../models/types';
import { register } from 'swiper/element/bundle';
import { environment } from '../../../../environment/environment';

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

  @Input() slides: CarouselSlide[] = [];
  @Input() autoplay: boolean = true;
  @Input() autoplayDelay: number = 3000;
  @Input() showNavigation: boolean = true;
  @Input() showPagination: boolean = true;
  @Input() loop: boolean = false;
  s3Url = environment.s3Url;
  @ViewChild('swiper', { static: false }) swiperRef!: ElementRef;

  constructor(private renderer: Renderer2){}
  ngOnInit(): void {   
    this.validateSlides();
  }

  ngAfterViewInit(): void {
    if (!this.autoplay) return;

    const swiperEl: any = this.swiperRef?.nativeElement;

    // Wait until swiper instance is ready
    const checkSwiper = setInterval(() => {
      if (swiperEl?.swiper) {
        swiperEl.swiper.autoplay.start();
        clearInterval(checkSwiper);
      }
    }, 100);
  }

  pauseAutoplay() {
    const swiperEl: any = this.swiperRef?.nativeElement;
    swiperEl?.swiper?.autoplay.stop();
  }

  resumeAutoplay() {
    const swiperEl: any = this.swiperRef?.nativeElement;
    swiperEl?.swiper?.autoplay.start();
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
      if (!slide.carousalImagePath) {
        console.warn('Carousel slide missing imageUrl, skipping slide');
        return false;
      }
      // if (!slide.altText) {
      //   slide.altText = 'Carousel image';
      // }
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
  // onSlideClick(slide: CarouselSlide): void {
  //   if (slide.link) {
  //     window.open(slide.link, '_blank');
  //   }
  // }
  
  /**
   * Handles image loading errors by providing fallback
   * 
   * @param event - The error event
   * @param slide - The slide with the failed image
   */
  onImageError(event: any, slide: CarouselSlide): void {
    console.warn(`Failed to load image: ${slide.carousalImagePath}`);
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
    return slide.carousalImagePath || index.toString();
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
