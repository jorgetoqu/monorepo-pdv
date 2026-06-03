import { Routes } from '@angular/router';
import { adminGuard } from '../../core/guards/role.guard';

export const CUPONES_ROUTES: Routes = [
  {
    path: '',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/cupon-list/cupon-list.page').then((m) => m.CuponListPage),
  },
  {
    path: 'nuevo',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/cupon-form/cupon-form.page').then((m) => m.CuponFormPage),
  },
  {
    path: ':id/editar',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/cupon-form/cupon-form.page').then((m) => m.CuponFormPage),
  },
];
