import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RatingModule } from 'primeng/rating';
import { DialogModule } from 'primeng/dialog';
import { CategoryService } from '../../../../services/category.service';
import { Category } from '../../../../models/category.model';
import { AddCategoryComponent } from "../add-category/add-category.component";
import { ConfirmDialog } from "primeng/confirmdialog";
import { Toast } from "primeng/toast";
import { ConfirmationService, MessageService } from 'primeng/api';
import { RouterModule } from '@angular/router';
import { ViewProductsCategoryComponent } from '../view-products-category/view-products-category.component';
@Component({
  selector: 'app-categories',
  imports: [CommonModule, RouterModule, TableModule, ButtonModule, RatingModule, DialogModule, AddCategoryComponent, ConfirmDialog, Toast],
    providers: [ConfirmationService, MessageService],  
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent implements OnInit, OnChanges {
  token: string = localStorage.getItem('authToken') || '';
  display = false;
  isEditMode = false;
  selectedCategory: Category | any = null;
  constructor(private categoryService: CategoryService, private confirmationService: ConfirmationService, private messageService: MessageService) { }
  ngOnChanges(changes: SimpleChanges): void {
    this.loadCategories();
  }
  ngOnInit(): void {
    this.loadCategories();  
  }
  confirmDelete(category: Category) {
  this.confirmationService.confirm({
      message: `Are you sure you want to delete "${category.name}"?`,
      header: 'Confirm Deletion',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Yes',
      rejectLabel: 'No',
      acceptButtonStyleClass: 'p-button-danger', // 🔴 red button
    rejectButtonStyleClass: 'p-button-secondary',
      accept: () => {
        if (typeof category.id === 'number') {
          this.categoryService.deleteCategory(category.id, this.token).subscribe({
            next: () => {
              this.messageService.add({
                severity: 'success',
                summary: 'Deleted',
                detail: 'Product deleted successfully!'
              });
              this.loadCategories();
            },
            error: (error: any) => {
              console.error('Error deleting product:', error);
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'Failed to delete product.'
              });
            }
          });
        } else {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Category ID is missing. Cannot delete.'
          });
        }
      },
      reject: () => {
        console.log('User cancelled deletion');
      }
    });}
  onCategorySaved() {
    this.display = false;
        this.isEditMode = false;
        this.loadCategories();
  }
  
  loadCategories(){
    
    console.log("🚀 loadProducts() called");
    this.categoryService.getCategories().subscribe({
    next: (data) => {
      console.log("📦 Data from API:", data);
      this.categories = data;
    },
    error: (err) => {
      console.error("❌ Error loading products:", err);
    }
  });
  }
 openAddDialog() {
      this.selectedCategory = null;
      this.isEditMode = false;
      this.display = true;
    }
deleteProduct(_t17: any) {
throw new Error('Method not implemented.');
}
openEditDialog(category: Category) {
console.log('Opening edit dialog for category:', category);
  if (category.id) {
    this.categoryService.getCategoryById(category.id,).subscribe({
      next: (data) => {
       
        console.log('Category data fetched for edit:', data);
        this.selectedCategory = data;
        this.isEditMode = true;
        this.display = true; // ✅ Move this inside the callback
      },
      error: (error) => {
        console.error('Failed to fetch product for edit', error);
      }
    });
  } else {
    console.error('category ID is undefined.');
  }}
  categories: any[] = [];

}
