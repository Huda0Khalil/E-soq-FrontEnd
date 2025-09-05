import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment'; 
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private url = environment.endpoints.productService + 'Products/';
  constructor( private http: HttpClient ) { }
  getProducts(): Observable<Product[]>{
    return this.http.get<Product[]>(`${this.url}`, { responseType: 'json' });
  }
  getProductById(id: string): Observable<any> {
    return this.http.get<any>(`${this.url}${id}`, { responseType: 'json' });
  }
  productsByIds(ids: string[]):Observable<Product[]> {
   return this.http.post<Product[]>(`${this.url}byIds`, ids, { responseType: 'json' });
  }
  addProduct(product: FormData, token:string):Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post<any>(`${this.url}`, product, { headers, responseType: 'json' });
  }
  updateProduct(Id: string , product: FormData, token:string): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  const updateUrl = this.url + Id;
  return this.http.put<any>(updateUrl, product, { headers,responseType: 'json' });
}
  deleteProduct(id: string, token:string): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.delete<any>(`${this.url}${id}`, { headers, responseType: 'json' });
  }
}
