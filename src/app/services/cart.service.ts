import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { AddCartItemRequest, Cart } from '../models/cart.model';
import { AuthService } from './auth.service';
import { BehaviorSubject, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private url = environment.endpoints.cartService ;
  private cartCountSubject: BehaviorSubject<number>;
  cartCount$: Observable<number>;
  constructor(private http: HttpClient, private authService: AuthService) { 
    const cart = localStorage.getItem('cart');
    let initialCount = 0;

    if (cart) {
      try {
        const cartJson = JSON.parse(cart);
        initialCount = cartJson.items?.length || 0;
      } catch {
        initialCount = 0;
      }
    }

    // ✅ Initialize subject with real count
    this.cartCountSubject = new BehaviorSubject<number>(initialCount);
   this.cartCount$ = this.cartCountSubject.asObservable();

  }
  
  refreshCartCount() { 
    const cart = localStorage.getItem('cart');
    if (cart) {
      const cartJson = JSON.parse(cart);
      this.cartCountSubject.next(cartJson.items?.length || 0);
    } else {
      this.cartCountSubject?.next(0);
    }
  }
  private getLocalCart(): Cart {
    const cartData = localStorage.getItem('cart');
    const userId = localStorage.getItem('userId') || '';
    return cartData ? JSON.parse(cartData) : { userId, items: [] };
  }

  private saveLocalCart(cart: Cart) {debugger
    localStorage.setItem('cart', JSON.stringify(cart));
    this.cartCountSubject.next(cart.items.length);
  }

  getCart(): Observable<Cart> {
    var headers = {
      authorization: `Bearer ${localStorage.getItem('authToken')}`  }
    const userId = localStorage.getItem('userId');
    if (!userId) return of(this.getLocalCart());

    return this.http.get<Cart>(`${this.url}/get`,{headers}).pipe(
      tap(cart => this.saveLocalCart(cart))
    );
  }

  addItem(productId: string, quantity: number = 1): Observable<any>{debugger
    const cart = this.getLocalCart();
    const existing = cart.items.find(i => i.productId === productId);
    if (existing) existing.quantity += quantity;
    else cart.items.push({ productId, quantity });

    this.saveLocalCart(cart);

    const userId = localStorage.getItem('userId');
    if (userId) {
      const request: AddCartItemRequest = { productId, quantity };
      var token = localStorage.getItem('authToken') || '';
      var headers = {
        'Authorization': `Bearer ${token}`};
      return this.http.post(`${this.url}/add`, request,{headers});
    }
    return of(null);
  }

  updateQuantity(productId: string, quantity: number): Observable<any> {debugger
    const cart = this.getLocalCart();
    const existing = cart.items.find(i => i.productId === productId);
    if (existing) existing.quantity = quantity;

    this.saveLocalCart(cart);

    const userId = localStorage.getItem('userId');
    if (userId) {
      const request: AddCartItemRequest = { productId, quantity };
      var token = localStorage.getItem('authToken') || '';
      var headers = {
        'Authorization': `Bearer ${token}`
      };
     return this.http.put(`${this.url}`, request,{headers});
    }
    return of(null);
  }
  removeItem(productId: string):Observable<any> {
    const cart = this.getLocalCart();
    cart.items = cart.items.filter(i => i.productId !== productId);
    this.saveLocalCart(cart);

    const userId = localStorage.getItem('userId');
    if (userId) {
      var token = localStorage.getItem('authToken') || '';
      var headers = {
        'Authorization': `Bearer ${token}`};  
      return this.http.delete(`${this.url}/${productId}`, {headers});
    }
    return of(null);
  }
 addCartToUser(token:any):Observable<any> {debugger
    const cart = this.getLocalCart();
    console.log(cart);
    // if(cart.userId && cart.userId != '') {
       const headers = {
      'Authorization': `Bearer ${token}`
    };  

    
    return this.http.post(`${this.url}/addCart`, cart, { headers });
  }
  clearCart(token: string) : Observable<any> {
  const cart = JSON.parse(localStorage.getItem('cart') || '{}');
  if(cart && cart.items.length > 0 && cart.userId != '') {
    localStorage.removeItem('cart');
    this.cartCountSubject.next(0);
    var headers = {
      'Authorization': `Bearer ${token}`};  
    return this.http.delete(`${this.url}`, {headers});
    return of(null);
  }
   
  return of(null);

 }


 }


