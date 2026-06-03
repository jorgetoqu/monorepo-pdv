import { Routes } from '@angular/router';
import { adminGuard } from '../../core/guards/role.guard';

export const INVENTARIO_ROUTES: Routes = [
  { path: '', redirectTo: 'movimientos', pathMatch: 'full' },
  {
    path: 'movimientos',
    loadComponent: () =>
      import('./pages/movimientos-list/movimientos-list.page').then((m) => m.MovimientosListPage),
  },
  {
    path: 'ajuste',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/ajuste-form/ajuste-form.page').then((m) => m.AjusteFormPage),
  },
  {
    path: 'bajo-stock',
    loadComponent: () =>
      import('./pages/bajo-stock-list/bajo-stock-list.page').then((m) => m.BajoStockListPage),
  },
];
