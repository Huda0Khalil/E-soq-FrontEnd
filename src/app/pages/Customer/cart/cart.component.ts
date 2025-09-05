import { CommonModule } from '@angular/common';
import { Component, Injectable, OnInit } from '@angular/core';
import { Cart } from '../../../models/cart.model';
import { FormsModule, NgModel } from '@angular/forms';
import { CartService } from '../../../services/cart.service';
import { ProductService } from '../../../services/product.service';
import { map, of } from 'rxjs';
import { DropdownModule } from 'primeng/dropdown';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from "../header/header.component";
import { CheckoutOrderComponent } from "../checkout-order/checkout-order.component";
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, DropdownModule, RouterModule, HeaderComponent, CheckoutOrderComponent, FooterComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})

export class CartComponent implements OnInit {

    quantities = Array.from({ length: 10 }, (_, i) => ({ label: i + 1, value: i + 1 }));
 totalItems = 0;
  totalPrice = 0;
  cart: Cart = { userId: '', items: [] };
  cartItems: any[] = [];
  token: string = localStorage.getItem('authToken') || '';
  userId: string = localStorage.getItem('userId') || '';
  isCheckout: boolean = false;
  constructor(private cartService: CartService, private productService: ProductService){}
  ngOnInit(): void {

    // this.cartService.getCart().subscribe({
    //   next: (cart) => {
    //     this.cart = cart;
    //     console.log('Cart loaded:', this.cart);
    //   },
    //   error: (err) => {
    //     console.error('Error loading cart:', err);
    //   }
    // });
    this.getCartWithDetails().subscribe({
      next: (cart) => {
        this.cartItems = cart;
        this.totalItems = this.cartItems.length;
        this.totalPrice = this.cartItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
        console.log('Cart with details loaded:', this.cartItems);
      },
      error: (err) => {
        console.error('Error loading cart with details:', err);
      }
    })
  }
clearCart() {
throw new Error('Method not implemented.');
}
removeFromCart(item: any) {
  this.cartService.removeItem(item.id).subscribe({
    next: () => {debugger
      this.cartItems = this.cartItems.filter(i => i.id !== item.id);
      this.totalItems = this.cartItems.length;
      this.totalPrice = this.cartItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
      console.log('Item removed from cart:', this.cartItems);
      if(this.cartItems.length == 0){
        this.isCheckout = false;
      }
     },
    error: (err) => {
      console.error('Error removing item from cart:', err);
    }});

}
updateQuantity(productId: any, quantity: any) {
  this.cartService.updateQuantity(productId, quantity).subscribe({
    next: () => {
      this.totalPrice = this.cartItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);

      // Optionally update cartItems or show a success message
      console.log('Quantity updated successfully');
    },
    error: (err) => {
      console.error('Error updating quantity:', err);
    }
  });
}
getCartWithDetails() { 
  const cart = JSON.parse(localStorage.getItem('cart') || '{}');

  if (!cart.items || cart.items.length === 0) {
    return of([]); // empty cart
  }

  const productIds = cart.items.map((item: any) => item.productId);

  return this.productService.productsByIds(productIds).pipe(
    map(products => {
      return cart.items.map((item: any) => {
        const product = products.find(p => p.id === item.productId);
        return {
          ...product,
          quantity: item.quantity,
          totalPrice: product ? product.price * item.quantity : 0
        };
      });
    })
  )
}
proceedToCheckout() {
  this.cart = JSON.parse(localStorage.getItem('cart') || '{}');
  if(this.userId == '' || this.userId == null){
    //login page
    window.location.href = '/login';
    return;
  }else if((this.cart != null || this.cart != '') && this.cart.userId == '' && this.cart.items.length > 0){
    this.cart.userId = this.userId;
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }
    this.cartService.addCartToUser(this.token).subscribe({
  next: (res) => console.log("API success:", res),
  error: (err) => console.error("API error:", err)
  });
  this.isCheckout = true;

  }
  
}
