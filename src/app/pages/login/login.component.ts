import { Component, NgModule, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormControl, FormsModule, NgForm } from '@angular/forms';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { RouterLink } from "../../../../node_modules/@angular/router/"; // Adjust the import path as necessary
// Update the import path below if your AuthService is located elsewhere
// For example, if it's in 'src/app/services/auth.service', use the following:

@Component({
  selector: 'app-login',
  standalone: true,

  imports: [ReactiveFormsModule, CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  userData ={
    Username: '',
    Password: ''
  }
  loginForm: any;
  errorMessage: string = '';

constructor( private authService:AuthService, private router : Router) { }
ngOnInit(): void {} 

onSubmit(form: NgForm) {
      console.log(form.value);
      this.errorMessage = ''; // Reset error message on new submission
      this.authService.login(form.value).subscribe({
        next: (response) => {debugger
          // handle successful login here
          console.log('Login successful:', response);
          console.log('response role: ', response.role);
          if (response.role[0] === 'Admin') {
            localStorage.setItem('authToken', response.token);
            this.router.navigate(['/Layout/home']);
          }
          else if (response.role[0] === 'Customer') {
            localStorage.setItem('authToken', response.token);
            this.router.navigate(['/home']);
          }
           else  {
            this.router.navigate(['/login']);
          }
        }, 
        error: (error) => {
          console.error('Login failed:', error);
          if (error.status === 400 || error.status === 401) {
              this.errorMessage = 'Invalid username or password.';
            } else {
              this.errorMessage = 'An error occurred. Please try again.';
            }
        }
      });
  if(form.valid) {    
    console.log(form.value);
  }else{
    console.log('Form is invalid');
  }
}
   

}
