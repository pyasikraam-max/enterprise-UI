import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CartStructure } from '../../../state/cart/cart.model';
import { Store } from '@ngrx/store';
import * as cartActions from '../../../state/cart/cart.actions';
import { Observable } from 'rxjs';
import { selectCartItems, selectCartTotal } from '../../../state/cart/cart.selectors';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MATERIAL_IMPORTS } from '../../files/material.component';

@Component({
  selector: 'app-cart-dialog',
  templateUrl: './cart-dialog.component.html',
  imports: [CommonModule, TranslateModule, ...MATERIAL_IMPORTS],
  standalone: true,
  styleUrls: ['./cart-dialog.component.scss']
})
export class CartDialogComponent {
  cartItems$!: Observable<CartStructure[]>;
  total$!: Observable<number>;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private store: Store
  ) {
    this.cartItems$ = this.store.select(selectCartItems);
    this.total$ = this.store.select(selectCartTotal);
  }

  addItemToCart(product: CartStructure) {
    const itemForCart = { ...product, quantity: 1 };
    this.store.dispatch(cartActions.addCart({ item: itemForCart }))
  }

  removeItemToCart(product: CartStructure) {
    this.store.dispatch(cartActions.removeCart({ id: product.id }))
  }
}
