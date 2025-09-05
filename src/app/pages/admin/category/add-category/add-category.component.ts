import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges  } from '@angular/core';
import { Category } from '../../../../models/category.model';
import { CommonModule } from '@angular/common';
// import { CategoryService } from '../../../services/category.service';
import { FormsModule } from '@angular/forms';
import { Product } from '../../../../models/product.model';
import { DropdownModule } from 'primeng/dropdown';
// import { ProductService } from '../../../../services/product.service';
import { ButtonModule } from 'primeng/button';
import { CategoryService } from '../../../../services/category.service';


@Component({
  selector: 'app-add-category',
  imports: [CommonModule, FormsModule, DropdownModule, ButtonModule],
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.css'
})
export class AddCategoryComponent implements OnInit, OnChanges {
  token: string = localStorage.getItem('authToken') || '';

onImageSelected(event: any) {
const file: File = event?.target.files?.[0];
this.selectedImage = null;
this.imagePreview = '';

  if(file){
    this.selectedImage = file;
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.imagePreview = e.target.result;
       console.log('Selected image:', this.selectedImage);
       console.log('Image preview:', this.imagePreview);
    };
   
    reader.readAsDataURL(file);
    
  }
}
  constructor(private categoryService:CategoryService){}
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }
  ngOnChanges(changes: SimpleChanges): void {
 if(this.isEditMode == true) {
      // Clone selectedProduct into product so editing works without mutating original
      this.category = { ...this.selectedCategory };
    this.existingImageUrl =  
      'https://localhost:7132/' + this.category?.image?.imageUrl || '';
      this.imagePreview = '';
        } else {
      // Reset product to default values when not in edit mode
      this.category = {
        id: 0,
        name: '',
        description: '',
        products: [],
        image: null
      };
    }  }
onSubmit() {debugger
 const formData = new FormData();
  formData.append('name', this.category.name);
  formData.append('description', this.category.description || '');
  if(!this.isEditMode){
    if (this.selectedImage) {
  formData.append('file', this.selectedImage); // assuming one file as per backend
}
    this.categoryService.addCategory(formData,this.token).subscribe({
    next: (response) => {
        console.log('category added successfully:', response);
        this.onSave.emit(); // Notify parent to close dialog or refresh list

          },
    error: (error) => {
      console.error('Error adding product:', error);
    }});
  }
   else {
      // formData.append('id', this.category.id?.toString() || '');

    if (this.selectedImage) {
      formData.append('file', this.selectedImage); // just one image
    }
  
      // formData.append('OldImagesUrls', this.existingImageUrl); // existing images
    if (typeof this.category.id === 'number') {
      this.categoryService.updateCategory(this.category.id, formData, this.token).subscribe({
        next: (response) => {
          console.log('Category updated successfully:', response);
          this.onSave.emit(); // Notify parent to close dialog or refresh list
        },
        error: (error) => {
          console.error('Error updating category:', error);
        }
      });
    } else {
      console.error('Category id is undefined or invalid.');
    }
  }
}
@Input() isEditMode:boolean = false;
@Input() selectedCategory!: Category;
@Output() onSave = new EventEmitter<void>();

category: Category = {
  id: 0,
  name: '',
  description: '',
  products: [],
  image: undefined
} 
selectedImage: File | null = null;
imagePreview: string = '';
existingImageUrl: string = '';
 
}
