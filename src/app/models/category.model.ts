import { Product } from "./product.model";

export interface Category {
  image: any;
  id?: number;
  name: string;
  description?: string;
  products: Product[];
//   categoryId?: string;
//   imageUrl?: string;
}