import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { logedGuard } from './core/guards/loged.guard';

export const routes: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layouts/blank-layout/blank-layout.component').then(m => m.BlankLayoutComponent),
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home', 
        loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'products',
        loadComponent: () => import('./components/products/products.component').then(m => m.ProductsComponent)
      },
      {
        path: 'categories',
        loadComponent: () => import('./components/categories/categories.component').then(m => m.CategoriesComponent)
      },
      {
        path: 'cart',
        loadComponent: () => import('./components/cart/cart.component').then(m => m.CartComponent) 
      },
      {
        path: 'brands',
        loadComponent: () => import('./components/brands/brands.component').then(m => m.BrandsComponent)
      },
      {
        path: 'details/:id',
        loadComponent: () => import('./components/details/details.component').then(m => m.DetailsComponent)
      },
      {
        path: 'allorders',
        loadComponent: () => import('./components/allorders/allorders.component').then(m => m.AllordersComponent)
      },
      {
        path: 'checkout/:id',
        loadComponent: () => import('./components/checkout/checkout.component').then(m => m.CheckoutComponent)
      }
    ]
  },
  {
    path: '',
    canActivate: [logedGuard],
    loadComponent: () => import('./layouts/auth-layout/auth-layout.component').then(m => m.AuthLayoutComponent),
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      {
        path: 'login',
        loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
      },
      {
        path: 'register',
        loadComponent: () => import('./components/register/register.component').then(m => m.RegisterComponent)
      },
      {
        path: 'forget',
        loadComponent: () => import('./components/forget-password/forget-password.component').then(m => m.ForgetPasswordComponent)
      }
    ]
  },
  {
    path: '**',
    loadComponent: () => import('./components/notfound/notfound.component').then(m => m.NotfoundComponent)
  }
];


// import { ForgetPasswordComponent } from './components/forget-password/forget-password.component';
// import { Routes } from '@angular/router';
// import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
// import { LoginComponent } from './components/login/login.component';
// import { RegisterComponent } from './components/register/register.component';
// import { BlankLayoutComponent } from './layouts/blank-layout/blank-layout.component';
// import { ProductsComponent } from './components/products/products.component';
// import { CategoriesComponent } from './components/categories/categories.component';
// import { CartComponent } from './components/cart/cart.component';
// import { BrandsComponent } from './components/brands/brands.component';
// import { HomeComponent } from './components/home/home.component';
// import { NotfoundComponent } from './components/notfound/notfound.component';
// import { authGuard } from './core/guards/auth.guard';
// import { logedGuard } from './core/guards/loged.guard';
// import { DetailsComponent } from './components/details/details.component';
// import { AllordersComponent } from './components/allorders/allorders.component';
// import { CheckoutComponent } from './components/checkout/checkout.component';

// export const routes: Routes = [
//   {
//     path: '',
//     component: BlankLayoutComponent,
//     canActivate: [authGuard],
//     children: [
//       { path: '', redirectTo: 'home', pathMatch: 'full' },
//       { path: 'home', component: HomeComponent },
//       { path: 'products', component: ProductsComponent },
//       { path: 'categories', component: CategoriesComponent },
//       { path: 'cart', component: CartComponent },
//       { path: 'brands', component: BrandsComponent },
//       { path: 'details/:id', component: DetailsComponent },
//       { path: 'allorders', component: AllordersComponent },
//       { path: 'checkout/:id', component: CheckoutComponent },

//     ],
//   },
//   {
//     path: '',component: AuthLayoutComponent,canActivate: [logedGuard],
//     children: [
//       { path: '', redirectTo: 'login', pathMatch: 'full' },
//       { path: 'login', component: LoginComponent },
//       { path: 'register', component: RegisterComponent },
//       { path: 'forget', component: ForgetPasswordComponent },

//     ],
//   },
  
//   { path: '**', component: NotfoundComponent },
// ];
