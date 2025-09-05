import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../../services/category.service';
import { FormsModule } from '@angular/forms';
import { Product } from '../../../models/product.model';
import { Category } from '../../../models/category.model';
import { DatePicker } from 'primeng/datepicker';
import { DropdownModule } from 'primeng/dropdown';
import { ProductService } from '../../../services/product.service';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-add-product',
  imports: [CommonModule, FormsModule, DatePicker, DropdownModule, ButtonModule],
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.css'
})
export class AddProductComponent implements OnInit, OnChanges {
categories: Category[] = [];
selectedImages: File[] = [];
imagePreviews: string[] = [];
existingImageUrls: string[] = [];
token: string = localStorage.getItem('authToken') || '';
@Input() isEditMode:boolean = false;
@Input() selectedProduct!: Product;
product: Product = {
    id: '',
    name: '',
    price: 0,
    description: '',
    stock: 0 ,
    addedAt: new Date(),
    category: undefined, 
   } 
@Output() onSave = new EventEmitter<void>();
constructor(private categoryService: CategoryService, private productService: ProductService) { }
  ngOnChanges(changes: SimpleChanges): void {
    
    if(this.isEditMode == true) {
      // Clone selectedProduct into product so editing works without mutating original
      this.product = { ...this.selectedProduct };
      this.getCategories();
    this.existingImageUrls = this.product.images?.map((img: any) => 
      'https://localhost:7132/' + img.imageUrl
    ) || [];
        } else {
      // Reset product to default values when not in edit mode
      this.product = {
        id: '',
        name: '',
        price: 0,
        description: '',
        stock: 0,
        addedAt: new Date(),
        category: undefined,
      };
    }
}
ngOnInit() {
    this.getCategories();
      }
onImageSelected(event: any) {
const files: FileList = event?.target.files;
this.selectedImages =[];
this.imagePreviews = [];
for(let i=0; i<files.length; i++) {
  const file = files.item(i);
  if(file){
    this.selectedImages.push(file);
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.imagePreviews.push(e.target.result);
    };
    reader.readAsDataURL(file);
    }
  }
}
onSubmit() {
if (!this.product.name || !this.product.price || !this.product.category) {
    return;
  }
  const formData = new FormData();
  formData.append('name', this.product.name);
  formData.append('price', this.product.price.toString());
  formData.append('description', this.product.description || '');
  formData.append('stock', this.product.stock?.toString() || '0');
  formData.append('addedAt', this.product.addedAt?.toISOString() || '');
  if (this.product.category) {
    formData.append('categoryId', this.product.category?.id ? this.product.category.id.toString() : '');
  } else {
    console.error('Category is required');
    return;
  }
   // formData.append('categoryId', this.product.category?.id || '');
  for (const [key, value] of formData.entries()) {
    console.log(`${key}:`, value);
  }
  if(!this.isEditMode){
    this.selectedImages.forEach((image) => {
      formData.append('Images', image);
    });
    this.productService.addProduct(formData,this.token).subscribe({
    next: (response) => {
        console.log('Product added successfully:', response);
        this.onSave.emit(); // Notify parent to close dialog or refresh list

          },
    error: (error) => {
      console.error('Error adding product:', error);
    }});
  }
  else {
      formData.append('id', this.product.id || '');

    this.selectedImages.forEach(image => {
      formData.append('NewImages', image); // multiple images
    });
    this.existingImageUrls.forEach(url => {
      formData.append('OldImagesUrls', url); // existing images
    });

  // this.selectedImages
    this.productService.updateProduct(this.product.id || '', formData, this.token).subscribe({
      next: (response) => {
        console.log('Product updated successfully:', response);
            this.onSave.emit(); // Notify parent to close dialog or refresh list

      },
      error: (error) => {
        console.error('Error updating product:', error);
      }
    });
  }
  
}

getCategories() {
  this.categoryService.getCategories().subscribe({
    next: (data) => {
      this.categories = data;

      // Match product.category by reference
      if (this.product?.category && this.product.category.id) {
        const match = this.categories.find(cat => cat.id === this.product.category!.id);
        if (match) {
          this.product.category = match;
        } else {
          console.warn('⚠️ No matching category found for ID:', this.product.category.id);
        }
      }
    },
    error: (err) => {
      console.error('❌ Error loading categories:', err);
    }
  });    
  }
}
