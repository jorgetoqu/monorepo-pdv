import { Routes } from '@angular/router';

export const REPORTES_ROUTES: Routes = [
  { path: '', redirectTo: 'ventas-dia', pathMatch: 'full' },
  {
    path: 'ventas-dia',
    loadComponent: () => import('./pages/ventas-dia/ventas-dia.page').then((m) => m.VentasDiaPage),
  },
  {
    path: 'productos-mas-vendidos',
    loadComponent: () =>
      import('./pages/productos-mas-vendidos/productos-mas-vendidos.page').then(
        (m) => m.ProductosMasVendidosPage,
      ),
  },
];
