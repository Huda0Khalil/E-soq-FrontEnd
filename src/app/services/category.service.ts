import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment'; 
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private url = environment.endpoints.productService + 'Category/';
  constructor(private http: HttpClient) { }
  getCategories() {
    return this.http.get<any>(`${this.url}`, { responseType: 'json' } );
  }
   getCategoryById(id: number): Observable<any> {
    return this.http.get<any>(`${this.url}${id}`, { responseType: 'json' });
  }
  
  addCategory(category: FormData, token: string):Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
      return this.http.post<any>(`${this.url}`, category, { headers, responseType: 'json' });
    }
  updateCategory(id: number, category: FormData, token: string): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    var x = this.http.put<any>(`${this.url}${id}`, category, { headers, responseType: 'json' });
    return x;
  }
  deleteCategory(id: number, token : string): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.delete<any>(`${this.url}${id}`, {headers, responseType: 'json' });
  }
}
