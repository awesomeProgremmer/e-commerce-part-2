import { Injectable, signal } from '@angular/core';
import { Product } from '../../shared/models/product';

@Injectable({
  providedIn: 'root'

})

export class ProductService{

  private products = signal<Product []>([
    {
      id: 1,
      name: 'Laptop',
      description: 'Business laptop',
      price: 70000,
      category: 'Electronics',
      stock: 10
    },
   {
      id: 2,
      name: 'Smartphone',
      description: 'Android smartphone',
      price: 30000,
      category: 'Electronics',
      stock: 20
    },

      {
      id: 3,
      name: 'Headphones',   
      description: 'Wireless headphones',
      price: 5000,
      category: 'Accessories',
      stock: 15
    },

      {
      id: 4,
      name: 'Keyboard',
      description: 'Mechanical keyboard',
      price: 2500,
      category: 'Accessories',
      stock: 25
    }

  ])

  getProducts(){
    return this.products;
  }

}
