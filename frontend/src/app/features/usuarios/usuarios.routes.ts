import { Routes } from '@angular/router';
import { adminGuard } from '../../core/guards/role.guard';

export const USUARIOS_ROUTES: Routes = [
  {
    path: '',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/usuario-list/usuario-list.page').then((m) => m.UsuarioListPage),
  },
  {
    path: 'nuevo',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/usuario-form/usuario-form.page').then((m) => m.UsuarioFormPage),
  },
  {
    path: ':id/editar',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/usuario-form/usuario-form.page').then((m) => m.UsuarioFormPage),
  },
];
