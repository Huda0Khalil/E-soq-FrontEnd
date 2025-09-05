import { Component, Input } from '@angular/core';
import { ProductService } from '../../../services/product.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-all-product',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './all-product.component.html',
  styleUrl: './all-product.component.css'
})
export class AllProductComponent {
constructor(private productService:ProductService, private route: ActivatedRoute
){}
  products: any[] = [];
  token: string = localStorage.getItem('authToken') || '';
  header = 'Products';
  // @Input()
   categoryId: number | null = null;
  ngOnInit() {
    this.route.params.subscribe(params => {
    this.categoryId = Number(this.route.snapshot.paramMap.get('categoryId'));});
    this.loadProducts();
  }
  
  loadProducts() {
    // this.categoryId = 13;
    console.log("🚀 loadProducts() called with categoryId:", this.categoryId);
    if(this.categoryId) {
      this.productService.getProducts().subscribe({
        next: (data) => {
          console.log("📦 Data from API:", data);
          this.products = data.filter((product: any) => product.categoryId === this.categoryId);
        },
        error: (err) => {
          console.error("❌ Error loading products:", err);
        }
      });
    } else {
    this.productService.getProducts().subscribe({
      next: (data) => {
        console.log("📦 Data from API:", data);
      this.header = 'All Products';
        this.products = data;
      },
      error: (err) => {
        console.error("❌ Error loading products:", err);
      }
    });
  }
}
}
