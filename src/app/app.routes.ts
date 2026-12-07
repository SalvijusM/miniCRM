import { Routes } from '@angular/router';
import { CompanyNew } from './components/company-new/company-new';
import { LoginForm } from './components/login-form/login-form';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {path:"", component:CompanyNew, canActivate:[authGuard]},
  {path:"login", component:LoginForm},
  {path:"**", redirectTo:""},
];
