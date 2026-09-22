import { Component, inject } from '@angular/core';
import { CartService } from '../../../core/service/cart.service';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
 cartService = inject(CartService);
 
}
