import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-register-customer',
  imports: [CommonModule, FormsModule],
  templateUrl: './register-customer.component.html',
  styleUrl: './register-customer.component.css'
})
export class RegisterCustomerComponent {
  userData ={
    fullName: '',
    address:'',
    email: '',
    phoneNumber: '',
    userName: '',
    role: 'Customer',
    Password: ''
  }
  errorMessage: string = '';

  constructor(private authService: AuthService, private router : Router){}
onSubmit(formData: NgForm) {
  this.authService.register(formData.value).subscribe({
    next: (response) => {
      console.log('Registration successful:', response);
      this.router.navigate(['/login']);

    },error: (error) => {
      console.error('Registration failed:', error);
    }      
});

}
}
