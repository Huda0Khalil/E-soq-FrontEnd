import { Category } from "./category.model";
import { Image } from "./Image.model";

export interface Product {
  id?: string;
  name: string;
  price: number;
  description?: string;
  stock?: number;
  addedAt?:Date;
  images?:FileList[]|Image[]; // Changed to FileList[]|Image[] to allow both types
  category?: Category;
//   categoryId?: string;
//   imageUrl?: string;
}