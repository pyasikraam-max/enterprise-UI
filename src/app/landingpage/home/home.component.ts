import { Component, ElementRef, HostListener, OnInit, QueryList, Renderer2, ViewChild, ViewChildren } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { ImageCarouselComponent } from '../../shared/components/image-carousel/image-carousel.component';
import { ConfigService } from '../../shared/services/config.service';
import { FoodProduct, CarouselSlide } from '../../shared/models/types';
import { MATERIAL_IMPORTS } from '../../shared/files/material.component';
import * as AOS from 'aos';

/**
 * Component for the home page section of the landing page.
 * This component displays the main welcome content including
 * an image carousel and shop information.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [TranslateModule, CommonModule, ImageCarouselComponent, ...MATERIAL_IMPORTS],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  shopName: string = '';
  featuredProducts: FoodProduct[] = [];
  carouselSlides: CarouselSlide[] = [];
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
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


  constructor(private config: ConfigService, private renderer: Renderer2) { }

  ngOnInit(): void {
    this.shopName = this.config.get<string>('shopName');
    this.initializeCarouselSlides();
  }

  ngAfterViewInit() {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true
    });

    this.renderer.listen(this.scrollContainer.nativeElement, 'scroll', () => {
      AOS.refresh();
    });
  }

  private initializeCarouselSlides(): void {
    this.carouselSlides = [
      {
        imageUrl: 'assets/images/burgers-slide.png',
        altText: 'Delicious burgers',
        title: 'Burgers that tantalize your taste buds',
        description: 'We provide burgers that will make you explode with taste'
      },
      {
        imageUrl: 'assets/images/sandwhich-slide.png',
        altText: 'Fresh sandwiches and wraps',
        title: 'Wraps and sandwiches made fresh',
        description: 'Enjoy a variety of fresh sandwiches and wraps crafted for your cravings'
      },
      {
        imageUrl: 'assets/images/naans-slide.png',
        altText: 'Soft and delicious naans',
        title: 'Naans baked to perfection',
        description: 'Savor our soft, fresh naans that pair perfectly with any dish'
      }
    ];

  }
}
