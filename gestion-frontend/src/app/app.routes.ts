import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { CustomersComponent } from './customers/customers.component';
import { ProductsComponent } from './products/products.component';
import { BillsComponent } from './bills/bills.component';
import { LayoutComponent } from './layout/layout.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },

  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'customers', component: CustomersComponent },
      { path: 'products', component: ProductsComponent },
      { path: 'bills', component: BillsComponent }
    ]
  }
];
