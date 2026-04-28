import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Customer, PagedCustomers } from '../models/customer.model';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private host: string = "http://localhost:8888/CUSTOMER-SERVICE/customers";

  constructor(private http: HttpClient) { }

  public getCustomers(): Observable<Customer[]> {
    return this.http.get<PagedCustomers>(this.host).pipe(
      map(data => data?._embedded?.customers || [])
    );
  }

  public saveCustomer(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(this.host, customer);
  }

  // Méthode pour modifier un client existant
  public updateCustomer(id: number, customer: Customer): Observable<Customer> {
    return this.http.put<Customer>(`${this.host}/${id}`, customer);
  }

  public deleteCustomer(id: number): Observable<any> {
    return this.http.delete(`${this.host}/${id}`);
  }
}
