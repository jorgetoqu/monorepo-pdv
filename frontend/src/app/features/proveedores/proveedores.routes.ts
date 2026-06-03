import { Routes } from '@angular/router';
import { adminGuard } from '../../core/guards/role.guard';

export const PROVEEDORES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/proveedor-list/proveedor-list.page').then((m) => m.ProveedorListPage),
  },
  {
    path: 'nuevo',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./pages/proveedor-form/proveedor-form.page').then((m) => m.ProveedorFormPage),
  },
  {
    path: ':folio/editar',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./pages/proveedor-form/proveedor-form.page').then((m) => m.ProveedorFormPage),
  },
  {
    path: ':folio',
    loadComponent: () =>
      import('./pages/proveedor-detail/proveedor-detail.page').then((m) => m.ProveedorDetailPage),
  },
];
