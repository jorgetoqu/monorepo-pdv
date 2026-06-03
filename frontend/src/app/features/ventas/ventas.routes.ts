import { Routes } from '@angular/router';

export const VENTAS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/venta-list/venta-list.page').then((m) => m.VentaListPage),
  },
  {
    path: 'pos',
    loadComponent: () => import('./pages/pos/pos.page').then((m) => m.PosPage),
  },
  {
    path: 'nueva',
    loadComponent: () => import('./pages/venta-nueva/venta-nueva.page').then((m) => m.VentaNuevaPage),
  },
  {
    path: ':folio',
    loadComponent: () => import('./pages/venta-detail/venta-detail.page').then((m) => m.VentaDetailPage),
  },
];
