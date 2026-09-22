import { Component, inject } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/service/cart.service';
import { Product } from '../../../shared/models/product';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {

  productService = inject(ProductService);

  cartService = inject(CartService);
  private http = inject(HttpClient);


  ngOnInit(): void {
    this.testInterceptor();
  }

   testInterceptor() {

    this.http.get('https://jsonplaceholder.typicode.com/posts/1')
      .subscribe({
        next: response => {
          console.log('Response:', response);
        },
        error: error => {
          console.error('Error:', error);
        }
      });

  }

  products = this.productService.getProducts();

  addToCart(product: Product): void {
    console.log('product added');
    this.cartService.addToCart(product);
  }
}
