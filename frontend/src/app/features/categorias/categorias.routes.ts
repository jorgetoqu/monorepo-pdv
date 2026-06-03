import { Routes } from '@angular/router';
import { adminGuard } from '../../core/guards/role.guard';

export const CATEGORIAS_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./pages/categoria-list/categoria-list.page').then((m) => m.CategoriaListPage) },
  {
    path: 'nueva',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/categoria-form/categoria-form.page').then((m) => m.CategoriaFormPage),
  },
  {
    path: ':id/editar',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/categoria-form/categoria-form.page').then((m) => m.CategoriaFormPage),
  },
  { path: ':id', loadComponent: () => import('./pages/categoria-detail/categoria-detail.page').then((m) => m.CategoriaDetailPage) },
];
