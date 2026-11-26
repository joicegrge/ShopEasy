import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { AuthService } from './core/services/auth.service';

const requireAccessToken: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.getAccessToken() ? true : router.parseUrl('/login');
};

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./features/login/login').then((module) => module.Login) },
  { path: 'products/:id', canActivate: [requireAccessToken], loadComponent: () => import('./features/product-detail/product-detail').then((module) => module.ProductDetail) },
  { path: 'products', canActivate: [requireAccessToken], loadComponent: () => import('./features/product-list/product-list').then((module) => module.ProductList) }
];
