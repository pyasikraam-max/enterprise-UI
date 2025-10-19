import { createAction, createReducer, on, props } from '@ngrx/store';
import * as cartActions from './cart.actions'
import { CartStorage, CartStructure } from './cart.model';

const savedCart = localStorage.getItem('cart');
const initialState: CartStorage = savedCart
  ? JSON.parse(savedCart)
  : { items: [], total: 0 };

const clearState: CartStorage = { items: [], total: 0 };

function totalCalculation(cart: CartStructure[]) {
    let total = 0;
    cart.forEach(element => {
        total += element.quantity * element.price;
    });
    return total;
}

export const cartReducer = createReducer(
    initialState,
    on(cartActions.addCart, (state, { item }) => {
        let updatedCart;
        let existingItem;
        existingItem = state.items.find((element) => {
            return element.id == item.id
        })

        if (existingItem) {
            updatedCart = state.items.map((element) => {
                if (item.id == element.id) {
                    return { ...element, quantity: element.quantity + 1 }
                }
                return element
            })
        } else {
            updatedCart = [...state.items, { ...item }];
        }

        return {
            items: updatedCart,
            total: totalCalculation(updatedCart)
        }

    }),
    on(cartActions.removeCart, (state, { id }) => {
        let updatedCart;
        let existingItem;
        let total = 0;
        existingItem = state.items.find((element) => {
            return element.id == id
        })

        updatedCart = state.items.map((element) => {
            if (id == element.id) {
                return { ...element, quantity: element.quantity - 1 }
            } else {
                return element;
            }

        }).filter(item => item.quantity > 0);

        updatedCart.forEach(element => {
            total += element.quantity * element.price;
        });
        return {
            items: updatedCart,
            total: totalCalculation(updatedCart)
        }
    }),
    on(cartActions.resetCart, (state) => {
        return clearState
    })
)
