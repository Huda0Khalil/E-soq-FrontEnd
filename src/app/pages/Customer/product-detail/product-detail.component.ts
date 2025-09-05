import { Component, model } from '@angular/core';
import { ProductService } from '../../../services/product.service';
import { ActivatedRoute } from '@angular/router';
import { GalleriaModule } from 'primeng/galleria';
import { HeaderComponent } from "../header/header.component";
import { CartService } from '../../../services/cart.service';
import { MessageService } from 'primeng/api';
import { Toast } from "primeng/toast";
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-product-detail',
  imports: [GalleriaModule, HeaderComponent, Toast, FooterComponent],
  providers: [MessageService],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent {
  productId!: string;
  product:any;
  token: string = localStorage.getItem('authToken') || '';

    responsiveOptions: any[] = [
        {
            breakpoint: '1300px',
            numVisible: 4
        },
        {
            breakpoint: '575px',
            numVisible: 1
        }
    ];
constructor(private productService: ProductService, private route: ActivatedRoute, private cartService: CartService, private messageService: MessageService) { }
ngOnInit() {
  this.productId = this.route.snapshot.paramMap.get('id') || '';
  this.loadProduct();
}
loadProduct() {
  if (this.productId) {
    this.productService.getProductById(this.productId).subscribe(
      product => {
        // Handle the product data
        this.product = product;
        this.product.description = "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
        console.log(product);
      },
      error => {
        // Handle error
        console.error('Error fetching product:', error);
      }
    );
  } else {
    console.error('Product ID is not defined');
  }
}
addToCart() {debugger
  if(this.product && this.product.id) {
    this.cartService.addItem(this.product.id, 1).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Added to Cart',
            detail: `Product "${this.product.name}" has been added successfully`,
            life: 3000
          });
        },
        error: (err: any) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to add product to cart',
            life: 3000
          });
          console.error(err);
        }
      });
  }
}
}
