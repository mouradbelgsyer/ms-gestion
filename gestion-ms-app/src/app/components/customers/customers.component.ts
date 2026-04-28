import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/customer.model';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-customers',
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.css'],
  standalone: false
})
export class CustomersComponent implements OnInit {
  customers: Customer[] = [];
  isLoading: boolean = false;
  customerForm!: FormGroup;
  editMode: boolean = false;
  currentCustomerId?: number;

  constructor(
    private customerService: CustomerService,
    private cd: ChangeDetectorRef,
    private fb: FormBuilder
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.handleGetCustomers();
  }

  initForm(): void {
    this.customerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      customerRef: ['', Validators.required] // Correspond au nouveau nom Backend
    });
  }

  handleGetCustomers(): void {
    this.isLoading = true;
    this.customerService.getCustomers().subscribe({
      next: (data) => {
        this.customers = data;
        this.isLoading = false;
        this.cd.detectChanges();
      }
    });
  }

  handleEditClick(c: Customer): void {
    this.editMode = true;
    this.currentCustomerId = c.id;
    this.customerForm.patchValue({
      name: c.name,
      email: c.email,
      phone: c.phone,
      customerRef: c.customerRef // Plus besoin de passer par .identity
    });
    this.customerForm.markAllAsTouched();
    this.cd.detectChanges();
    window.scrollTo(0, 0);
  }

  handleSaveCustomer(): void {
    if (this.customerForm.valid) {
      // Directement les valeurs du formulaire car les noms matchent le Backend
      const customerData: Customer = this.customerForm.value;

      if (this.editMode && this.currentCustomerId) {
        this.customerService.updateCustomer(this.currentCustomerId, customerData).subscribe({
          next: () => this.resetFormAndRefresh(),
          error: () => alert("Erreur modification")
        });
      } else {
        this.customerService.saveCustomer(customerData).subscribe({
          next: () => this.resetFormAndRefresh(),
          error: () => alert("Erreur enregistrement")
        });
      }
    }
  }

  resetFormAndRefresh(): void {
    this.editMode = false;
    this.currentCustomerId = undefined;
    this.customerForm.reset();
    this.handleGetCustomers();
    this.cd.detectChanges();
  }

  handleDeleteCustomer(c: Customer): void {
    if (confirm(`Voulez-vous supprimer définitivement ${c.name} ?`)) {
      this.customerService.deleteCustomer(c.id!).subscribe(() => this.handleGetCustomers());
    }
  }
}
