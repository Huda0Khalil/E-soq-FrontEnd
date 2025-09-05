import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../services/order.service';
import { OrderStatus } from '../../../models/order.model';

@Component({
  selector: 'app-orders',
  imports: [HeaderComponent, CommonModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent implements OnInit {
   orderStatusLabels: { [key: number]: string } = {
    [OrderStatus.Pending]: 'Pending',
    [OrderStatus.Confirmed]: 'Confirmed',
    [OrderStatus.Cancelled]: 'Cancelled',
    [OrderStatus.Rejected]: 'Rejected'
  };
  constructor(private orderService: OrderService){}
  ngOnInit(): void {
    this.token = localStorage.getItem('authToken');
    if (this.token) {
      this.orderService.getOrdersUser(this.token).subscribe({
        next:(res)=>{
          this.orders = (res as any).$values.map((order:any)=>{
            return{
              ...order,
              Items: order.Items?.$values || []
            };
          });
          console.log("res",this.orders);
        },
        error:(err)=>{
          console.log(err);
        }
      });
    } else {
      // Handle missing token case, e.g., show error or redirect
      console.error('Token is missing');
    }
  }
  token: string | null = null;
  orders : any[]=[];
  orderItems: any;
  isModalOpen: boolean = false;
  openModal() {
    this.isModalOpen = true;
  }
  closeModal() {
    this.isModalOpen = false;
  }
  getStatusColor(status: any): string {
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
  viewItem(){

  }
}
