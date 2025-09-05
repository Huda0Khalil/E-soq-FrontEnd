import { Component, inject, Injectable } from '@angular/core';
import { AllProductComponent } from "../all-product/all-product.component";
import { Product } from '../../../models/product.model';
import { ProductService } from '../../../services/product.service';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
// Import the CarouselModule from the appropriate library, e.g., PrimeNG
import { CarouselModule } from 'primeng/carousel';
import { Button } from "primeng/button";
import { HeaderComponent } from "../../Customer/header/header.component";
import { AllCategoryComponent } from "../all-category/all-category.component";
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, CarouselModule, HeaderComponent, AllCategoryComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
// @Injectable({
//   providedIn: 'root'
// })
export class HomeComponent {
products: any[] = [];
responsiveOptions: any[] | undefined;

constructor(private productService: ProductService ){
  this.responsiveOptions = [
            {
                breakpoint: '1400px',
                numVisible: 2,
                numScroll: 1,
            },
            {
                breakpoint: '1199px',
                numVisible: 3,
                numScroll: 1,
            },
            {
                breakpoint: '767px',
                numVisible: 2,
                numScroll: 1,
            },
            {
                breakpoint: '575px',
                numVisible: 1,
                numScroll: 1,
            },
        ];
}
ngOnInit() {
    this.productService.getProducts().subscribe((data: Product[]) => {
      this.products = data.slice(0,4);
    });
  }
}
