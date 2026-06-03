import { Routes } from '@angular/router';
import { adminGuard } from '../../core/guards/role.guard';

export const PRODUCTOS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/producto-list/producto-list.page').then((m) => m.ProductoListPage),
  },
  {
    path: 'nueva',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./pages/producto-form/producto-form.page').then((m) => m.ProductoFormPage),
  },
  {
    path: ':codigo/editar',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./pages/producto-form/producto-form.page').then((m) => m.ProductoFormPage),
  },
  {
    path: ':codigo/ajuste',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./pages/producto-ajuste/producto-ajuste.page').then((m) => m.ProductoAjustePage),
  },
  {
    path: ':codigo',
    loadComponent: () =>
      import('./pages/producto-detail/producto-detail.page').then((m) => m.ProductoDetailPage),
  },
];
