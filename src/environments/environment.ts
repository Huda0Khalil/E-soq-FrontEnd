import { OrderService } from "../app/services/order.service";

export const environment = {
  production: false,
  endpoints: {
    userService: 'https://localhost:44369/api/Auth',
    productService: 'https://localhost:7132/api/',
    orderService: 'https://localhost:7216/api/Order',
    cartService: 'https://localhost:44305/api/Cart',
  }
};