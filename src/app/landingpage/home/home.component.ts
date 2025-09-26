import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { ImageCarouselComponent } from '../../shared/components/image-carousel/image-carousel.component';
import { ConfigService } from '../../shared/services/config.service';
import { FoodProduct, CarouselSlide } from '../../shared/models/types';
import { MATERIAL_IMPORTS } from '../../shared/files/material.component';

/**
 * Component for the home page section of the landing page.
 * This component displays the main welcome content including
 * an image carousel and shop information.
 */
@Component({
    selector: 'app-home',
    standalone:true,
    imports: [TranslateModule, CommonModule, ImageCarouselComponent, MATERIAL_IMPORTS],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  shopName: string = '';
  featuredProducts: FoodProduct[] = [];
  carouselSlides: CarouselSlide[] = [];
foods = [
  {
    name: 'Classic Burger',
    category: 'Fast Food',
    description: 'Juicy grilled burger with fresh lettuce, tomato, and cheese.',
    image: 'assets/images/burgers.png'
  },
  {
    name: 'Tandoori Naan',
    category: 'Indian',
    description: 'Soft and fluffy naan baked in a traditional tandoor, perfect with curries.',
    image: 'assets/images/naans.png'
  },
  {
    name: 'Sandwich Delight',
    category: 'Snack',
    description: 'Fresh sandwich with crisp vegetables and a savory filling.',
    image: 'assets/images/sandwhich.png'
  }
];


  constructor(private config: ConfigService) {}
  
  /**
   * Lifecycle hook that is called after component initialization
   */
  ngOnInit(): void {
    this.shopName = this.config.get<string>('shopName');
    this.initializeCarouselSlides();
    // In a real application, we would fetch the featured products from a service
  }
  
  /**
   * Initialize carousel slides with featured images
   */
  private initializeCarouselSlides(): void {
    this.carouselSlides = [
      {
        imageUrl: 'assets/images/second.png',
        altText: 'Delicious appetizer platter',
        title: 'Paints to brighten',
        description: 'We are the dealers of Delux paints and provide painting masterclass'
      },
      {
        imageUrl: 'assets/images/full.png',
        altText: 'Fresh main course dish',
        title: 'Fans and what more',
        description: 'We provide various electricals appliances for you'
      },
      {
        imageUrl: 'assets/images/electrical.jpg',
        altText: 'Decadent dessert presentation',
        title: 'choose one of many appliances',
        description: 'Get all your electrical appliances needs in our shop'
      }
    ];
  }
}
