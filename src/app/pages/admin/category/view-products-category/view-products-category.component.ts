import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CategoryService } from '../../../../services/category.service';
import { ActivatedRoute } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
// import { ProductService } from '../../../services/product.service';
// import { AddProductComponent } from "../add-product/add-product.component"; // Adjust the import path as necessary
import { Product } from '../../../../models/product.model';
import { TableModule } from 'primeng/table';
import { RatingModule } from 'primeng/rating';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { AddProductComponent } from '../../add-product/add-product.component';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../../services/product.service';
@Component({
  selector: 'app-view-products-category',
  imports: [CommonModule, TableModule, ButtonModule, RatingModule, DialogModule, AddProductComponent,ConfirmDialogModule, ToastModule],
  providers: [ConfirmationService, MessageService],
  templateUrl: './view-products-category.component.html',
  styleUrl: './view-products-category.component.css'
})
export class ViewProductsCategoryComponent implements OnInit {
  token: string = localStorage.getItem('authToken') || '';
  products: Product[] = [];
  categoryId!: number;
  display = false;
  isEditMode = false;
  selectedProduct: Product | any = null;
  categoryName: string = '';
  constructor(private route: ActivatedRoute, private categoryService: CategoryService, private productService: ProductService, private cdr: ChangeDetectorRef, private confirmationService: ConfirmationService, private messageService: MessageService) { }

  onProductSaved() {
      this.display = false;
      this.isEditMode = false;
      this.loadProductsByCategory(this.categoryId);
      setTimeout(() => {
      this.cdr.detectChanges();
      console.log('Product saved, dialog closed');
      console.log('Products after save:', this.products);
    }, 200);}
  // This component is currently empty, but you can add functionality here
  // to view products in a specific category.
 
  ngOnInit(): void {
    this.categoryId = Number(this.route.snapshot.paramMap.get('id'));
    if(this.categoryId) {
      this.loadProductsByCategory(this.categoryId);
    }
    // Initialization logic can go here
  }
  loadProductsByCategory(categoryId: number) { 
    this.categoryService.getCategoryById(categoryId).subscribe({
      next: (category) => {
        this.products = category.products || [];  
        this.categoryName = category.name || '';
        console.log('Products in category:', this.products);
      },
      error: (err) => {
        console.error('Error fetching products for category:', err);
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
      this.productService.deleteProduct(product.id,this.token).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Deleted',
            detail: 'Product deleted successfully!'
          });
          this.loadProductsByCategory(this.categoryId);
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
}
