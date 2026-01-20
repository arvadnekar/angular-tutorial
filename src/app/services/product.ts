import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Product {
//   constructor() {
//     console.log('Product Service Called');
//   }
//   getProduct() {
//     return [
// { name: 'Laptop',brand:'lenovo', price: 50000 },
// { name: 'Mobile',brand:'samsung', price: 20000 },
// { name: 'Tablet',brand:'apple', price: 30000 },
//     ];
//   }
constructor(private http: HttpClient) {
}

getProductList() {
  const url = "https://dummyjson.com/products";
  return this.http.get(url);
}
}

