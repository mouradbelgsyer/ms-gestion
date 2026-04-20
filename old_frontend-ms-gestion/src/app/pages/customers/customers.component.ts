import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.css']
})
export class CustomersComponent implements OnInit {

  customers: any[] = [];

  form: any = {
    id: '',
    name: '',
    email: '',
    phone: '',
    identity: ''
  };

  editMode = false;

  constructor(private service: CustomerService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.service.getCustomers().subscribe(data => {
      this.customers = data;
    });
  }

  save() {
    if (this.editMode) {
      this.service.updateCustomer(this.form).subscribe(() => {
        this.load();
        this.reset();
      });
    } else {
      this.service.addCustomer(this.form).subscribe(() => {
        this.load();
        this.reset();
      });
    }
  }

  edit(c: any) {
    this.form = { ...c };
    this.editMode = true;
  }

  delete(id: number) {
    this.service.deleteCustomer(id).subscribe(() => this.load());
  }

  reset() {
    this.form = { id:'', name:'', email:'', phone:'', identity:'' };
    this.editMode = false;
  }
}
