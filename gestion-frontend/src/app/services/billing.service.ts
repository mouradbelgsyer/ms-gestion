import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BillingService {

  private api = 'http://localhost:8083/bills';

  constructor(private http: HttpClient) {}

  getBills(): Observable<any> {
    return this.http.get(this.api);
  }

  addBill(bill: any): Observable<any> {
    return this.http.post(this.api, bill);
  }

  updateBill(bill: any): Observable<any> {
    return this.http.put(`${this.api}/${bill.id}`, bill);
  }

  deleteBill(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }
}
