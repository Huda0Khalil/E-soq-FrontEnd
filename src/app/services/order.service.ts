import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrderStatus } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor( private http: HttpClient) { }
 private url = environment.endpoints.orderService ;
  
 getOrders(token:string): Observable<any[]> {
   const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
   return this.http.get<any[]>(`${this.url}`,{headers, responseType: 'json' });
}
getOrderById(id: string): Observable<any> {
  return this.http.get<any>(`${this.url}/order/${id}`, { responseType: 'json' });
}
updateOrderStatus(orderId: any, status:OrderStatus, token:string): Observable<any> {
   const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
return this.http.put<any>(`${this.url}?orderId=${orderId}&status=${status}`, {}, {headers, responseType: 'json' });
}
createOrder(userId: string, shippingDetails:any, token:string ): Observable<any> {debugger
   const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  return this.http.post<any>(`${this.url}/${userId}`, shippingDetails, {headers});

}
getOrdersUser(token:string): Observable<any[]> {
  const userId = localStorage.getItem('userId');
  const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  return this.http.get<any[]>(`${this.url}/${userId}`, {headers, responseType:'json' });
}
}