//  public int Id { get; set; }
//  public required string ImageUrl { get; set; }
//  public Category? Category { get; set; } = null!;
//  public int? CategoryId { get; set; }
//  public Product? Product { get; set; } = null!;

import { Category } from "./category.model";
import { Product } from "./product.model";

//  public Guid? ProductId { get; set; }
export interface Image {
  id?: string;
  imageUrl: string;
  categoryId?: string;
  productId?: string;
  category?: Category; // Assuming Category is defined elsewhere
  product?: Product; // Assuming Product is defined elsewhere
}