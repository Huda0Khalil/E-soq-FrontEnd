import { Component, Output } from '@angular/core';
import { CategoryService } from '../../../services/category.service';
import { error } from 'console';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EventEmitter } from 'stream';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-all-category',
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './all-category.component.html',
  styleUrl: './all-category.component.css'
})
export class AllCategoryComponent {
categories: any[] = [];
@Output() categoryId: number | null = null;
constructor(private categoryService: CategoryService) {}
ngOnInit() {
  this.categoryService.getCategories().subscribe({
    next: (data) => {
      this.categories = data;
      console.log("📦 Categories loaded:", this.categories);
    },
    error: (err) => {
      console.error("❌ Error loading categories:", err);
    }
});
} 
goToProducts(Id: number) {
  this.categoryId = Id;
  console.log("🚀 Category ID selected:", this.categoryId);
  
}
}