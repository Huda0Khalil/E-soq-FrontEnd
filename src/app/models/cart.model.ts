export interface AddCartItemRequest {
  productId: string;
  quantity: number;
}
export interface CartItem {
  productId: string; // GUID string
  quantity: number;
}

export interface Cart {
  userId: string; // GUID string
  items: CartItem[];
}