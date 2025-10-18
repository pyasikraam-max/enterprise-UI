import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CartStorage } from './cart.model';

export const selectCartState = createFeatureSelector<CartStorage>('cart');

export const selectCartItems = createSelector(selectCartState, state => state.items);
export const selectCartTotal = createSelector(selectCartState, state => state.total);

