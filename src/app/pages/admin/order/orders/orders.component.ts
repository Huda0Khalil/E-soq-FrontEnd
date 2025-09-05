import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Table, TableModule } from 'primeng/table';
import { Order, OrderStatus } from '../../../../models/order.model';
import { OrderService } from '../../../../services/order.service';
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { Dialog } from "primeng/dialog";
import { OrderItemsComponent } from "../order-items/order-items.component";
import { AuthService } from '../../../../services/auth.service';

@Component({
  selector: 'app-orders',
  imports: [CommonModule, TableModule, IconField, InputIcon, Dialog, OrderItemsComponent],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent implements OnInit {
  display = false;
  userInfo: any = null;
  token: string = localStorage.getItem('authToken') || '';
  @ViewChild('dt') dt!: Table; // Make sure to import Table from 'primeng/table'
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  selectedOrder: Order | any = null;
  orderStatusLabels: { [key: number]: string } = {
  [OrderStatus.Pending]: 'Pending',
  [OrderStatus.Confirmed]: 'Confirmed',
  [OrderStatus.Cancelled]: 'Cancelled',
  [OrderStatus.Rejected]: 'Rejected'
  };
  
  constructor(private orderService: OrderService, private authService: AuthService) {}
  
  ngOnInit(): void {
    // This method can be used to fetch orders from a service
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getOrders(this.token).subscribe({
      next: (data) =>{
     
        console.log("📦 Orders data from API:", data);
        this.orders = (data as any).$values || [];
        console.log('Orders loaded:', this.orders);
        console.log('first order:', this.orders[0]);
      },
      error: (err) => {
        console.error("❌ Error loading orders:", err);
      }
   });
 }
  openOrderItemsDialog(order: any) {
    this.selectedOrder = order;
    this.display = true;
    this.userInfo = this.getUserInfo(order.UserId);
    console.log('Selected order for items:', this.selectedOrder);
    console.log('User info for selected order:', this.userInfo);
  }
  onOrderSaved() {debugger
    this.display = false;
    this.loadOrders();
    
  }
  
  getStatusColor(status: OrderStatus): string {
    switch (status) {
      case OrderStatus.Pending:
        return '#ffeeba'; // light yellow
      case OrderStatus.Confirmed:
        return '#d4edda'; // light green
      case OrderStatus.Cancelled:
        return '#f8d7da'; // light red
      case OrderStatus.Rejected:
        return '#f5c6cb'; // pink
      default:
        return 'transparent';
    }
  }
  onGlobalFilter(event: Event, table: any) {
    const input = event.target as HTMLInputElement;
    table.filterGlobal(input.value, 'contains');
    console.log('Global filter applied:', input.value);
  }
  getUserInfo(userId: string) {debugger
    return this.authService.getUserInfo(userId).subscribe({
      next: (user) => {
        console.log('User info:', user);
        this.userInfo = user;
      },
      error: (err) => {
        console.error('Error fetching user info:', err);
      }
    });
  }
// onGlobalFilter(event: Event) {
//   const input = event.target as HTMLInputElement;
//   const filterValue = input.value.toLowerCase();

//   this.filteredOrders = this.orders.filter(order => {
//     return Object.keys(order).some(key  => {
//       const value = (order as any)[key];

//       // Convert Date, Number, etc. to string for comparison
//       return value && value.toString().toLowerCase().includes(filterValue);
//     });
//   });

//   console.log('Custom global filter applied:', filterValue);
// }

}
