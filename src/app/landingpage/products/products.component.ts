import { Component, inject, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import _ from 'lodash';
import { MenuGroup, SubMenuItem } from './product.model';
import { ProductService } from '../../shared/services/product.service';
import { environment } from '../../../environment/environment';
import { MATERIAL_IMPORTS } from '../../shared/files/material.component';
import { Store } from '@ngrx/store';
import { CartStructure } from '../../state/cart/cart.model';
import { selectCartItems, selectCartTotal } from '../../state/cart/cart.selectors';
import { Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CartDialogComponent } from '../../shared/popups/cart-dialog/cart-dialog.component';
import { StoreService } from '../../shared/services/store.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, TranslateModule, ...MATERIAL_IMPORTS],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class ProductsComponent implements OnInit {

  menuItems: MenuGroup[] = [];
  groupedMenu: any = [];
  s3Url = environment.s3Url;
  loading: boolean = true;
  cartItems$!: Observable<CartStructure[]>;
  total$: any;
  vals!: number;
  cartItems!: CartStructure[];
  storeService: StoreService = inject(StoreService);
  workerData: any = {};
  constructor(private productService: ProductService, private store: Store, private dialog: MatDialog) {
    this.cartItems$ = this.store.select(selectCartItems);
    this.total$ = this.store.select(selectCartTotal);
    this.cartItems$.subscribe(items => {
      this.cartItems = items;
    })
  }

  ngOnInit() {
    let companyId = 1;
    this.productService.getProducts(companyId).subscribe((data: any) => {
      console.log('Menu items loaded:', _.groupBy(data, 'group'));
      this.groupedMenu = data.products;

      if (typeof Worker !== 'undefined') {
        const worker = new Worker(new URL('../../../app.worker', import.meta.url));
        worker.postMessage(this.groupedMenu);
        this.loading = false;


        worker.onmessage = ({ data }) => {
          console.log('Sum is', data);
          this.workerData = data;
          worker.terminate(); // stop the worker when done
        };
      } else {
        console.log('Web Workers not supported in this environment.');
      }

    }, error => {
      console.error('Error loading menu items:', error);
      this.loading = false;
    });
  }

  openCartDialog() {
    this.dialog.open(CartDialogComponent, {
      width: '420px',
      maxHeight: '80vh', // so cart scrolls if too long
      panelClass: 'custom-cart-dialog'
    });
  }

  quantityValue(product: CartStructure) {
    const found = this.cartItems.find(i => i.id === product.id);
    return found ? found.quantity : 0;
  }

}
