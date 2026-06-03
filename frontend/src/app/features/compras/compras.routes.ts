import { Routes } from '@angular/router';
import { adminGuard } from '../../core/guards/role.guard';

export const COMPRAS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/compra-list/compra-list.page').then((m) => m.CompraListPage),
  },
  {
    path: 'nueva',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/compra-form/compra-form.page').then((m) => m.CompraFormPage),
  },
  {
    path: ':folio',
    loadComponent: () => import('./pages/compra-detail/compra-detail.page').then((m) => m.CompraDetailPage),
  },
];
