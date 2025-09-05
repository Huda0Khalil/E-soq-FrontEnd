import { CommonModule } from '@angular/common';
import { Component, Injectable, OnChanges, OnDestroy, OnInit, SimpleChanges, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { get } from 'http';
import { json } from 'stream/consumers';
import { CartService } from '../../../services/cart.service';
import { Subscription } from 'rxjs';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
@Injectable({
  providedIn: 'root'
})
export class HeaderComponent implements OnInit, OnDestroy{

 routes = {
    home: '/home',
    cart: '/cart',
    categories: '/all-categories',
    products: '/all-products',
    orders: '/orders'
  };
  userId! :string;
  token! :string;
  username :string = localStorage.getItem('userName')!;
  private cartService = inject(CartService); 

  constructor(private authService: AuthService) { } 
  cartCount: number = 0;
  private sub: Subscription | null = null;

  ngOnInit() {
  this.userId = localStorage.getItem('userId')!;
  this.cartService.refreshCartCount(); // make sure BehaviorSubject reflects localStorage
  this.sub = this.cartService.cartCount$.subscribe(count => {
    this.cartCount = count;
  });
  }
  ngOnDestroy() {
    this.sub = this.cartService.cartCount$.subscribe(count => {
    this.cartCount = count;
  });
    this.sub?.unsubscribe();
  
  }
  logout() {
  this.token = localStorage.getItem('authToken')!;
  this.authService.logOut(this.token).subscribe({
    next: (res) => {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userId');
      localStorage.removeItem('userName');
      if(this.cartCount > 0){
         this.cartService.clearCart(this.token).subscribe({
            next: () => {
              this.cartCount = 0;
              this.cartService.refreshCartCount();
            },
            error: (err: any) => {
              console.error('Error clearing cart:', err);
            }
          });
       }
     
      window.location.href = '/home';     
    },
    error: (err) => {
      console.error('Logout failed', err);
    }
  });
} 
}

