import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { LayoutComponent } from './pages/admin/layout/layout.component';
import { ProductsComponent } from './pages/admin/products/products.component';
import { ViewProductComponent } from './pages/admin/view-product/view-product.component';
import { HomeComponent } from './pages/admin/home/home.component';
import { CategoriesComponent } from './pages/admin/category/categories/categories.component';
import { ViewProductsCategoryComponent } from './pages/admin/category/view-products-category/view-products-category.component';
import { AuthGuard } from './auth.guard';
import { OrdersComponent } from './pages/admin/order/orders/orders.component';
import { OrderItemsComponent } from './pages/admin/order/order-items/order-items.component';
import { AllProductComponent } from './pages/Customer/all-product/all-product.component';

export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch: 'full'},
    {
        path: 'login',
        component: LoginComponent
    }
    ,
    {
        path: 'Layout',
        component: LayoutComponent,
        canActivate: [AuthGuard], // protect the layout with the guard
        data: { roles: ['Admin'] }, // specify allowed roles for this route
        children: [
           { path: '', redirectTo: 'home', pathMatch: 'full' },
          {
            path: 'home',
            component: HomeComponent,
            canActivate: [AuthGuard], // protect with the guard
            data: { roles: ['Admin'] } // specify allowed roles for this route
          },
           {
             path: 'Products',
             component: ProductsComponent,
             canActivate: [AuthGuard], 
data: { roles: ['Admin'] } // specify allowed roles for this route
            },
            {
              path: 'Products/view/:id',
              component: ViewProductComponent, 
              canActivate: [AuthGuard], 
data: { roles: ['Admin'] } // specify allowed roles for this route
            },
            {
              path: 'categories',
              component: CategoriesComponent,
              canActivate: [AuthGuard], 
data: { roles: ['Admin'] } // specify allowed roles for this route
            },
            {
              path: 'categories/view-products-category/:id',
              component: ViewProductsCategoryComponent,
              canActivate: [AuthGuard] ,
              data: { roles: ['Admin'] } // specify allowed roles for this route
            },
            {
              path: 'orders',
              component: OrdersComponent,
              canActivate: [AuthGuard] ,
data: { roles: ['Admin'] } // specify allowed roles for this route
              // children:[
              //   {
              //     path: 'order-items/:id',
              //     component: OrderItemsComponent
              //   }
              // ]
            },
            {
              path: 'order-items/:id',
              component: OrderItemsComponent,
              canActivate: [AuthGuard] ,
              data: { roles: ['Admin'] } // specify allowed roles for this route
            }

    ]
    },
    {
      path: 'home',
      // component: HomeComponent,
      loadComponent: () => import('./pages/Customer/home/home.component').then(m => m.HomeComponent),
      // canActivate: [AuthGuard] 
      // , data: { roles: ['Customer'] } // specify allowed roles for this route

    },
    {
      path: 'register',
      loadComponent: () => import('./pages/Customer/register-customer/register-customer.component').then(m => m.RegisterCustomerComponent),
    },
    {
      path: 'all-products',
      loadComponent: () => import('./pages/Customer/all-product/all-product.component').then(m => m.AllProductComponent),
      // component: AllProductComponent,

    },
    {
      path: 'all-categories',
      loadComponent: () => import('./pages/Customer/all-category/all-category.component').then(m => m.AllCategoryComponent),

    },
    {
    path: 'all-products/:categoryId',
    loadComponent: () => import('./pages/Customer/all-product/all-product.component')
      .then(m => m.AllProductComponent)
    },
    {
      path: 'product-detail/:id',
      loadComponent: () => import('./pages/Customer/product-detail/product-detail.component').then(m => m.ProductDetailComponent)
    } 
    ,{
      path: 'cart',
      loadComponent: () => import('./pages/Customer/cart/cart.component').then(m => m.CartComponent),
      // canActivate: [AuthGuard]
    },
    {
      path: 'order',
      loadComponent: () => import('./pages/Customer/checkout-order/checkout-order.component').then(m => m.CheckoutOrderComponent),
    },
    {
      path:'orders',
      loadComponent: ()=> import('./pages/Customer/orders/orders.component').then(m => m.OrdersComponent)
    }

    
];
