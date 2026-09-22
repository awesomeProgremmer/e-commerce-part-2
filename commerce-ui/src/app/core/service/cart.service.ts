import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../../shared/models/product';
import { CartItem } from '../../shared/models/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems = signal<CartItem[]>([]);

  items = this.cartItems.asReadonly();

  itemCount = computed(() =>
    this.cartItems().reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  totalPrice = computed(() =>
    this.cartItems().reduce(
      (total, item) =>
        total + item.product.price * item.quantity,
      0
    )
  );

  addToCart( product: Product): void {

    this.cartItems.update(items => {

      const existingItem = items.find(
        item => item.product.id === product.id
      );

      if (existingItem) {

        return items.map(item =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1
              }
            : item
        );

      }

      return [
        ...items,
        {
          product,
          quantity: 1
        }
      ];

    });

  }

  removeFromCart(productId: number): void {

    this.cartItems.update(items =>
      items.filter(item => item.product.id !== productId)
    );

  }

  increaseQuantity(productId: number): void {

    this.cartItems.update(items =>
      items.map(item =>
        item.product.id === productId
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    );

  }

  decreaseQuantity(productId: number): void {

    this.cartItems.update(items =>
      items
        .map(item =>
          item.product.id === productId
            ? {
                ...item,
                quantity: item.quantity - 1
              }
            : item
        )
        .filter(item => item.quantity > 0)
    );

  }

  clearCart(): void {
    this.cartItems.set([]);
  }
}