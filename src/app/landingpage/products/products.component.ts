import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { FoodProduct } from '../../shared/models/types';
import { HttpClient } from '@angular/common/http';
import _ from 'lodash';
import { MenuGroup, SubMenuItem } from './product.model';
import { ProductService } from '../../shared/services/product.service';
import { environment } from '../../../environment/environment';
import { MATERIAL_IMPORTS } from '../../shared/files/material.component';

@Component({
    selector: 'app-products',
    standalone:true,
    imports: [CommonModule, TranslateModule, ...MATERIAL_IMPORTS],
    templateUrl: './products.component.html',
    styleUrl: './products.component.scss',
    encapsulation: ViewEncapsulation.None
})
export class ProductsComponent implements OnInit {
 
   menuItems :MenuGroup[] = [];
  groupedMenu: any = [];
  s3Url = environment.s3Url;
  loading: boolean = true;
   constructor(private productService: ProductService ) { }
 
   ngOnInit() {
    let companyId = 1;
         this.productService.getProducts(companyId).subscribe((data:any) => {
       console.log('Menu items loaded:', _.groupBy(data, 'group') );
       this.groupedMenu = data.products;
       this.loading = false;
     }, error => {
       console.error('Error loading menu items:', error);
       this.loading = false;
     });
   }
   getallItems(menu: SubMenuItem[]): string {
   return menu
 .map(s => s.item)
     .join(', ');
 }
 onExpand(submenu: SubMenuItem) {
   submenu.isExpanded = !submenu.isExpanded;
 }
}
