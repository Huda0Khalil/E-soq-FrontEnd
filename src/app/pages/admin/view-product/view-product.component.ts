import { Component, OnInit } from '@angular/core';
import { Product } from '../../../models/product.model';
import { ProductService } from '../../../services/product.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-view-product',
  imports: [CommonModule],
  templateUrl: './view-product.component.html',
  styleUrl: './view-product.component.css'
})
export class ViewProductComponent implements OnInit {
    id!: string ;

  constructor(private route: ActivatedRoute, private productService: ProductService){
    
  }
  product!: any;
  ngOnInit(): void { 

    this.id = this.route.snapshot.paramMap.get('id') || '';
    console.log('Product ID from route:', this.id);
    this.loadProduct(this.id);
  }
  loadProduct(id:any) {
    this.productService.getProductById(id).subscribe({
      next: (product: Product) => {
        console.log('Product loaded:', product);
        this.product = product;
      },
      error: (err) => {
        console.error('Error fetching product:', err);
      }
    });

  }
}
