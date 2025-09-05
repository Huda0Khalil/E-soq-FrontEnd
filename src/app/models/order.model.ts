export interface Order {
  id?: string;
  userId: string;
  userName: string;
  totalPrice: number;
  createdDate?: Date;
  status?: OrderStatus; // e.g., 'Pending', 'Shipped', 'Delivered'
  paymentMethod?: string; // e.g., 'Credit Card', 'PayPal' 
  items?: OrderItem[]; // Array of order items 
}
export enum OrderStatus {
  Pending = 0,
  Confirmed = 1,
  Cancelled = 2,
  Rejected = 3
}
export interface OrderItem {
status: any;
  id?: string; // Optional ID for the order item
  orderId: string; // Reference to the order this item belongs to
  productId: string;
  productName: string;
  quantity: number;
  price: number; // Price per item
  totalPrice?: number; // Total price for this item (quantity * price)
}
export const orderStatusLabels: { [key: number]: string } = {
  [OrderStatus.Pending]: 'Pending',
  [OrderStatus.Confirmed]: 'Confirmed',
  [OrderStatus.Cancelled]: 'Cancelled',
  [OrderStatus.Rejected]: 'Rejected'
};
export const orderStatusKeys: number[] = [
  OrderStatus.Pending,
  OrderStatus.Confirmed,
  OrderStatus.Cancelled,
  OrderStatus.Rejected
];
export interface ShippingDetails {
  userName?: string;
  RecipientName: string;
  address: string;
  city: string;  
  country: string;
  phoneNumber: string;
  paymentMethod: string;
}


