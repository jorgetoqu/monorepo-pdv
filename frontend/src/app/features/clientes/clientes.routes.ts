import { Routes } from '@angular/router';
import { adminGuard } from '../../core/guards/role.guard';

export const CLIENTES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/cliente-list/cliente-list.page').then((m) => m.ClienteListPage),
  },
  {
    path: 'nuevo',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/cliente-form/cliente-form.page').then((m) => m.ClienteFormPage),
  },
  {
    path: ':id/editar',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/cliente-form/cliente-form.page').then((m) => m.ClienteFormPage),
  },
];
