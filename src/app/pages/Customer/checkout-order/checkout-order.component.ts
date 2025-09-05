import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ShippingDetails } from '../../../models/order.model';
import { OrderService } from '../../../services/order.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FooterComponent } from "../footer/footer.component";


@Component({
  selector: 'app-checkout-order',
  imports: [CommonModule, FormsModule, FooterComponent],
  templateUrl: './checkout-order.component.html',
  styleUrl: './checkout-order.component.css'
})
export class CheckoutOrderComponent implements OnInit {
  userId: string = localStorage.getItem('userId') || '';
  username: string = localStorage.getItem('userName') || '';
  token: string = localStorage.getItem('authToken') || '';
  message: string = '';
  isError: boolean = false;
onSubmit(data: NgForm) {
  console.log(data.value);
//  data.value.forEach((element: any) => {
//   console.log(element);
//  });
/*
public string UserName { get; set; }
public string RecipientName { get; set; }
public string Address { get; set; }
public string City { get; set; }
public string Country { get; set; }
public string PhoneNumber { get; set; }
public string? PaymentMethod { get; set; } = "cache" */
  const formData = new FormData();
  formData.append("RecipientName", data.value.RecipientName);
  formData.append("Address", data.value.address);
  formData.append("City", data.value.city);
  formData.append("country", data.value.country);
  formData.append("PaymentMethod", data.value.paymentMethod);
  formData.append("PhoneNumber", data.value.phoneNumber);
  formData.append("UserName", this.username);
  this.orderService.createOrder(this.userId, formData, this.token ).subscribe({
    next: (res) => { 
      this.isError = false;
      this.message = "Your order is being processed...";
      const submitBtn = document.getElementById("submit") as HTMLButtonElement | null;
      if (submitBtn) {
        submitBtn.disabled = true;
      }
       },
    error: (err) => { 
      this.isError = true;
      this.message = "❌ Failed to place order. Please try again.";
     }
  });
}

  shippingDetails : ShippingDetails ={
    userName: localStorage.getItem('userName') || '',
    RecipientName: '',
    city: '',
    address: '',
    country: '',
    phoneNumber: '',
    paymentMethod: ''
  };
  constructor(private orderService:OrderService, private snackBar: MatSnackBar) { }

  ngOnInit(): void {

  }

}
