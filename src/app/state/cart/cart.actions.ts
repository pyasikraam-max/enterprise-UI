import { createAction, props } from '@ngrx/store';
import { CartStructure } from './cart.model';

export const addCart = createAction(
`Adding of cart takes place`,
props<{item:CartStructure}>()
);

export const removeCart = createAction(
`Removing of cart product takes place`,
props<{id:number}>()
)

export const updateCart = createAction(
`Updating of cart product takes place`,
props<{id:number,quantity:number}>()
)

export const resetCart = createAction(
`Resetting cart to default`
)