import { Component, OnInit } from '@angular/core';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit{
  routes = {
    home: '/Layout/home',
    categories: '/Layout/categories',
    products: '/Layout/Products',
    orders: '/Layout/orders'
  };
  username! :string;
  userId! : string;
  token!: string;
  constructor(private authService: AuthService) { }
  ngOnInit(): void {
    this.username = localStorage.getItem('userName') ?? '';
    this.userId = localStorage.getItem('userId') ?? '';
    this.token = localStorage.getItem('authToken') ?? '';
  }
  logout(){
  this.authService.logOut(this.token).subscribe({
    next: (res) => {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userId');
      localStorage.removeItem('userName');   
      window.location.href = '/login';     
    },
    error: (err) => {
      console.error('Logout failed', err);
    }
  });
} }

  
  

