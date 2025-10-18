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
import { Store } from '@ngrx/store';
import { CartStructure } from '../../state/cart/cart.model';
import { selectCartItems, selectCartTotal } from '../../state/cart/cart.selectors';
import * as cartActions from '../../state/cart/cart.actions';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { MatDialog } from '@angular/material/dialog';
import { CartDialogComponent } from '../../shared/popups/cart-dialog/cart-dialog.component';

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
      this.loading = false;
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


  addItemToCart(product: CartStructure) {
    const itemForCart = { ...product, quantity: 1 };
    this.store.dispatch(cartActions.addCart({ item: itemForCart }))
  }

  removeItemToCart(product: CartStructure) {
    this.store.dispatch(cartActions.removeCart({ id: product.id }))
  }

}
