import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as CartActions from './cart.actions';
import { ProductService } from '../../shared/services/product.service';
import { mergeMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable()
export class CartEffects {
  constructor(private actions$: Actions, private productService: ProductService) {}
  loadCartItems$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.loadCartItems),
      mergeMap((action: ReturnType<typeof CartActions.loadCartItems>) =>
        this.productService.getProducts(action.companyId).pipe(
          map((data: any) => CartActions.loadCartItemsSuccess({ items: data.products })),
          catchError(error => of(CartActions.loadCartItemsFailure({ error })))
        )
      )
    )
  );
}
