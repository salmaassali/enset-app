import { Injectable, Service } from '@angular/core';

@Service()
@Injectable({
  providedIn: 'root',
})
export class Product {
  products: any[] = [
    { id: 1, name: 'Computer', price: 2300, selected: true },
    { id: 2, name: 'Printer', price: 1200, selected: false },
    { id: 3, name: 'Smart Phone', price: 1100, selected: true },
  ];
  constructor() {}
  getAllProducts() {
    return this.products;
  }
  deleteProduct(product: any): void {
    this.products.filter((p: any) => p.id != product.id);
  }
}


