import { Component, ElementRef, HostListener, OnInit, QueryList, Renderer2, ViewChild, ViewChildren } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { ImageCarouselComponent } from '../../shared/components/image-carousel/image-carousel.component';
import { ConfigService } from '../../shared/services/config.service';
import { FoodProduct, CarouselSlide } from '../../shared/models/types';
import { MATERIAL_IMPORTS } from '../../shared/files/material.component';
import * as AOS from 'aos';
import { HomeService } from '../../shared/services/home.service';
import { environment } from '../../../environment/environment';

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

  aboutSections:any = [];
  bannerContent:any = [];
  s3Url = environment.s3Url;


  constructor(private config: ConfigService, private renderer: Renderer2,private homeService:HomeService) { }

  ngOnInit(): void {
    this.shopName = this.config.get<string>('shopName');
        let companyId = 1;
         this.homeService.getHomePageDetails(companyId).subscribe((data:any) => {
        console.log('Company details loaded:', data );
        if(data && data.details){
        this.aboutSections = data.details.aboutBoxes;
        this.bannerContent = data.details?.banner[0];
        this.carouselSlides = data.details.carousals;
        AOS.refresh();
        }else{
        this.aboutSections = [];
        this.bannerContent = [];
        this.carouselSlides = [];
        }
         })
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
}
