import { Routes } from '@angular/router';
import { ProductListComponent } from './features/products/product-list/product-list.component';
import { HomeComponent } from './features/home/home.component';
import { CartComponent } from './features/cart/cart/cart.component';
import { LoginComponent } from './features/auth/login/login.component';
import { authGuard } from './core/guards/auth.guard';
import { RegisterComponent } from './features/auth/register/register.component';


export const routes: Routes = [
{
path:'',
redirectTo: 'home',
pathMatch: 'full'
},
{
    path: 'home',   
    component: HomeComponent,

},
{
    path: 'products',
    component: ProductListComponent
},
 
   {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'cart',
    component: CartComponent,
    canActivate: [authGuard ]
  },
  {
    path: 'register',
    component: RegisterComponent
  }

];
