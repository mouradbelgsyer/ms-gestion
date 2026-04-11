import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CustomerService } from '../services/customer.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customers.component.html'
})
export class CustomersComponent implements OnInit {

  customers: any[] = [];

  newCustomer: any = {
    name: '',
    email: '',
    phone: '',
    identity: ''
  };

  editCustomer: any = null;

  constructor(
    private customerService: CustomerService,
    private cd: ChangeDetectorRef   // ✅ IMPORTANT
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers() {
    this.customerService.getCustomers().subscribe(data => {
      this.customers = data;
      this.cd.detectChanges(); // 🔥 FIX PRINCIPAL
    });
  }

  addCustomer() {
    this.customerService.addCustomer(this.newCustomer).subscribe(() => {
      this.loadCustomers();
      this.resetForm();
    });
  }

  edit(c: any) {
    this.editCustomer = c;
    this.newCustomer = { ...c };
  }

  updateCustomer() {
    this.customerService.updateCustomer(this.newCustomer).subscribe(() => {
      this.loadCustomers();
      this.resetForm();
    });
  }

  deleteCustomer(id: number) {
    this.customerService.deleteCustomer(id).subscribe(() => {
      this.loadCustomers();
    });
  }

  cancelEdit() {
    this.resetForm();
  }

  resetForm() {
    this.newCustomer = { name: '', email: '', phone: '', identity: '' };
    this.editCustomer = null;
  }
}
