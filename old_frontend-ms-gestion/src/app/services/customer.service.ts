import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  // ✅ VIA GATEWAY (RECOMMANDÉ)
  private apiUrl = 'http://localhost:8888/CUSTOMER-SERVICE/customers';

  constructor(private http: HttpClient) {}

  getCustomers(): Observable<any[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => {
        // Spring Data REST format
        return res._embedded?.customers || [];
      })
    );
  }

  addCustomer(customer: any) {
    return this.http.post(this.apiUrl, customer);
  }

  updateCustomer(customer: any) {
    return this.http.put(`${this.apiUrl}/${customer.id}`, customer);
  }

  deleteCustomer(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
