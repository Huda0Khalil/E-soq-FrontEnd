import { ChangeDetectorRef, Component, OnChanges, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RatingModule } from 'primeng/rating';
import { DialogModule } from 'primeng/dialog';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ProductService } from '../../../services/product.service';
import { AddProductComponent } from "../add-product/add-product.component"; // Adjust the import path as necessary
import { Product } from '../../../models/product.model';
@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, RatingModule, DialogModule, AddProductComponent,ConfirmDialogModule, ToastModule],
  providers: [ConfirmationService, MessageService],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit, OnChanges {
  products: any[] = [];
  display = false;
  isEditMode = false;
  selectedProduct: Product | any = null; 
  token: string = localStorage.getItem('authToken') || '';

  constructor(private productService: ProductService, private cdr: ChangeDetectorRef, private confirmationService: ConfirmationService,
  private messageService: MessageService) { }
  ngOnInit() {
      this.loadProducts();
    }
    ngOnChanges() {
      console.log('Changes detected in ProductsComponent');
      this.loadProducts();
    }
    loadProducts(){
    
    console.log("🚀 loadProducts() called");
  this.productService.getProducts().subscribe({
    next: (data) => {
      console.log("📦 Data from API:", data);
      this.products = data;
    },
    error: (err) => {
      console.error("❌ Error loading products:", err);
    }
  });
  }
    
    openAddDialog() {
      this.selectedProduct = null;
      this.isEditMode = false;
      this.display = true;
    }
    openEditDialog(product: Product) {
  console.log('Opening edit dialog for product:', product);
  if (product.id) {
    this.productService.getProductById(product.id).subscribe({
      next: (data) => {
        if (data.addedAt) {
          data.addedAt = new Date(data.addedAt);
        }
        console.log('Product data fetched for edit:', data);
        this.selectedProduct = data;
        this.isEditMode = true;
        this.display = true; // ✅ Move this inside the callback
      },
      error: (error) => {
        console.error('Failed to fetch product for edit', error);
      }
    });
  } else {
    console.error('Product ID is undefined.');
  }
}
confirmDelete(product: any) {
  this.confirmationService.confirm({
    message: `Are you sure you want to delete "${product.name}"?`,
    header: 'Confirm Deletion',
    icon: 'pi pi-exclamation-triangle',
    acceptLabel: 'Yes',
    rejectLabel: 'No',
    acceptButtonStyleClass: 'p-button-danger', // 🔴 red button
  rejectButtonStyleClass: 'p-button-secondary',
    accept: () => {
      this.productService.deleteProduct(product.id, this.token).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Deleted',
            detail: 'Product deleted successfully!'
          });
          this.loadProducts();
        },
        error: (error) => {
          console.error('Error deleting product:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to delete product.'
          });
        }
      });
    },
    reject: () => {
      console.log('User cancelled deletion');
    }
  });
}

    onProductSaved() {
      this.display = false;
      this.isEditMode = false;
      this.loadProducts();
      setTimeout(() => {
      this.cdr.detectChanges();
      console.log('Product saved, dialog closed');
      console.log('Products after save:', this.products);
    }, 200);


    }
 
}
