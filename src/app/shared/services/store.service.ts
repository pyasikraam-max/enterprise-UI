import { Injectable } from '@angular/core';
import { CartStructure } from '../../state/cart/cart.model';
import { Store } from '@ngrx/store';
import * as cartActions from '../../state/cart/cart.actions';

@Injectable({
  providedIn: 'root'
})
export class StoreService {

  constructor(private store: Store) { }

  addItemToCart(product: CartStructure) {
    const itemForCart = { ...product, quantity: 1 };
    this.store.dispatch(cartActions.addCart({ item: itemForCart }))
  }

  removeItemToCart(product: CartStructure) {
    this.store.dispatch(cartActions.removeCart({ id: product.id }))
  }

  resetCart() {
    this.store.dispatch(cartActions.resetCart())
  }

}
