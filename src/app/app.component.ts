import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { NgHttpLoaderComponent } from 'ng-http-loader';
import { selectCartState } from './state/cart/cart.selectors';

/**
 * Root component of the application.
 * This component serves as the entry point for the application
 * and contains the root router outlet.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgHttpLoaderComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  constructor(private store: Store) {
    this.store.select(selectCartState).subscribe(cartState => {
      localStorage.setItem('cart', JSON.stringify(cartState));
    });
  }

  title = 'productweb';
}
