import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  products: any[] = [];

  newProduct: any = {
    name: '',
    modele: '',
    price: 0,
    quantity: 0
  };

  editProduct: any = null;

  constructor(private productService: ProductService,
              private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe(data => {
      this.products = [...data];
      this.cdr.detectChanges();
    });
  }

  addProduct() {
    this.productService.addProduct(this.newProduct).subscribe(() => {
      this.loadProducts();
      this.resetForm();
    });
  }

  editProductFn(p: any) {
    this.editProduct = {...p};
    this.newProduct = {...p};
  }

  updateProduct() {
    this.productService.updateProduct(this.newProduct).subscribe(() => {
      this.loadProducts();
      this.resetForm();
    });
  }

  deleteProduct(id: number) {
    this.productService.deleteProduct(id).subscribe(() => {
      this.loadProducts();
    });
  }

  cancelEdit() {
    this.resetForm();
  }

  resetForm() {
    this.newProduct = { name: '', modele: '', price: 0, quantity: 0 };
    this.editProduct = null;
  }
}
