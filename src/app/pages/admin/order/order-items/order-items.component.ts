import { Component, EventEmitter, Input, OnChanges, OnInit, Output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../../../../services/order.service';
import { Order, OrderItem, OrderStatus, orderStatusLabels, orderStatusKeys } from '../../../../models/order.model';
import { CommonModule } from '@angular/common';
import { Console } from 'console';
import { AuthService } from '../../../../services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-order-items',
  imports: [CommonModule, FormsModule],
  templateUrl: './order-items.component.html',
  styleUrl: './order-items.component.css'
})
export class OrderItemsComponent implements OnInit,OnChanges {
assignDelivery(arg0: OrderItem[]) {
throw new Error('Method not implemented.');
}
cancelOrder(arg0: OrderItem[]) {
throw new Error('Method not implemented.');
}


constructor(private route: ActivatedRoute, private orderService: OrderService, private authService:AuthService) {}
id!: string;
@Input() selectedOrder: Order | any = null;
order : Order | any = null;
orderItems!: OrderItem[]| any[]; // Assuming order items are an array, adjust type as necessary
orderStatusLabels = orderStatusLabels;
orderStatusKeys = orderStatusKeys;
@Input() userInfo: any = null;
@Output() onSave = new EventEmitter<void>();
token: string = localStorage.getItem('authToken') || '';

ngOnInit(): void {
    // this.id = this.route.snapshot.paramMap.get('id') || '';
    // console.log('Order ID from route:', this.id);
   this.id = this.selectedOrder?.id || '';
    console.log('Selected Order ID:', this.id);
    console.log('Selected Order:', this.selectedOrder);
  //   this.orderService.getOrderById(this.id).subscribe({
  //     next: (order: Order) => {
  //       console.log('Order loaded:', order);
  //       this.order = order;
  //       this.orderItems = (order.items as any).$values ; 
  //       console.log('Order items:', this.orderItems);
  //       this.getUserInfo(this.selectedOrder!.userId);
  //     },
  //     error: (err) => {
  //       console.error('Error fetching order:', err);
  //     } 
  //   // this.loadOrderItems(this.id);
  // });
  // this.getUserInfo(this.order.userId);
}
    ngOnChanges() {
    console.log('Changes detected in OrderItemsComponent');
    console.log('userInfo:', this.userInfo);
        this.orderItems = (this.selectedOrder?.Items as any).$values || [];
    console.log('Order items:', this.orderItems);

    }
// getUserInfo(userId: string) {
//   return this.authService.getUserInfo(userId).subscribe({
//     next: (user) => {
//       console.log('User info:', user);
//       this.userInfo = user;
//     },
//     error: (err) => {
//       console.error('Error fetching user info:', err);
//     }
//   });
// }
getStatusClass(st: any): string {
  var status = orderStatusLabels[st];
  switch (status?.toLowerCase()) {
    case 'pending':
      return 'badge pending';
    case 'confirmed':
      return 'badge confirmed';
    case 'cancelled':
      return 'badge cancelled';
      case 'rejected':
      return 'badge cancelled';
    default:
      return 'badge';
  }
}
updateStatus(){debugger
 var updatedStatus = this.selectedOrder?.Status;
 
  this.orderService.updateOrderStatus(this.selectedOrder.Id, updatedStatus, this.token).subscribe({
    next: (res) => {
      console.log('Order status updated!', res);
      this.onSave.emit(); // Notify parent to close dialog or refresh list
    },
    error: (err) => {
      console.error('Failed to update status:', err);
    }
  });
}

}