import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { BillingService } from '../services/billing.service';
import { CustomerService } from '../services/customer.service';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-bills',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './bills.component.html',
  styleUrls: ['./bills.component.css']
})
export class BillsComponent implements OnInit {

  bills: any[] = [];
  customers: any[] = [];
  products: any[] = [];

  newBill: any = {
    customerId: null,
    billingDate: '',
    productItems: []
  };

  selectedProduct: any;
  quantity: number = 1;

  editingBillId: number | null = null;

  constructor(
    private billingService: BillingService,
    private customerService: CustomerService,
    private productService: ProductService,
    private cdr: ChangeDetectorRef   // ✅ IMPORTANT
  ) {}

  ngOnInit(): void {
    this.loadAll();
  }

  // ✅ CHARGEMENT CENTRALISÉ
  loadAll() {
    this.billingService.getBills().subscribe(data => {
      this.bills = [...data];
      this.cdr.detectChanges();   // 🔥 FIX
    });

    this.customerService.getCustomers().subscribe(data => {
      this.customers = [...data];
      this.cdr.detectChanges();   // 🔥 FIX
    });

    this.productService.getProducts().subscribe(data => {
      this.products = [...data];
      this.cdr.detectChanges();   // 🔥 FIX
    });
  }

  addProduct() {
    if (this.selectedProduct && this.quantity > 0) {
      this.newBill.productItems = [
        ...this.newBill.productItems,
        {
          productId: this.selectedProduct.id,
          price: this.selectedProduct.price,
          quantity: this.quantity
        }
      ];
      this.cdr.detectChanges(); // 🔥
    }
  }

  removeItem(index: number) {
    this.newBill.productItems.splice(index, 1);
    this.newBill.productItems = [...this.newBill.productItems];
    this.cdr.detectChanges(); // 🔥
  }

  getTotal(items: any[]) {
    return items.reduce((sum, i) => sum + (i.price * i.quantity), 0);
  }

  getCustomerName(id: number) {
    const c = this.customers.find(c => c.id == id);
    return c ? c.name : '';
  }

  editBill(b: any) {
    this.newBill = JSON.parse(JSON.stringify(b));
    this.editingBillId = b.id;
    this.cdr.detectChanges(); // 🔥
  }

  saveBill() {
    if (this.editingBillId) {
      this.billingService.updateBill(this.newBill).subscribe(() => {
        this.loadAll();
        this.resetForm();
      });
    } else {
      this.billingService.addBill(this.newBill).subscribe(() => {
        this.loadAll();
        this.resetForm();
      });
    }
  }

  deleteBill(id: number) {
    this.billingService.deleteBill(id).subscribe(() => {
      this.loadAll();
    });
  }

  resetForm() {
    this.newBill = { customerId: null, billingDate: '', productItems: [] };
    this.editingBillId = null;
    this.cdr.detectChanges(); // 🔥
  }

  cancelEdit() {
    this.resetForm();
  }
}
