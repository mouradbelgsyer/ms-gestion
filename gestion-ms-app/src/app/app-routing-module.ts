import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomersComponent } from './components/customers/customers.component';

const routes: Routes = [
  // Si on tape l'adresse sans rien, on affiche directement les clients
  { path: '', component: CustomersComponent },
  { path: 'customers', component: CustomersComponent },
  // Capture toutes les mauvaises adresses et renvoie vers l'accueil
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
