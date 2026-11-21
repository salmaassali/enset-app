import { Component, OnInit } from '@angular/core';
import { Product } from '../services/product'; // 1. Importez le service (ajustez le chemin)

@Component({
  imports: [], // Laissez vide si vous utilisez @for et @if natifs dans le HTML
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {
  products: any[] = [];

  // 2. Injectez le service avec la majuscule (Product)
  constructor(private productService: Product) {}

  ngOnInit() {
    this.getAllproducts();
  }

  getAllproducts(): void {
    this.products = this.productService.getAllProducts();
  }

  handleDelete(product: any) {
    let v = confirm('Are you sure you want to delete this product?');
    if (v == true) {
      this.productService.deleteProduct(product); // Nom de méthode correct
      this.getAllproducts();
    }
  }
}
