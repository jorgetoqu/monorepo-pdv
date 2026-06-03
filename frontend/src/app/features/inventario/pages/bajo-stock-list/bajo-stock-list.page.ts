import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Opcion } from '../../../../core/models/catalogo.model';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../../../shared/components/stat-card/stat-card.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { UiButtonComponent } from '../../../../shared/ui/ui-button.component';
import { CurrencyMxPipe } from '../../../../shared/pipes/currency-mx.pipe';
import { CategoriaService } from '../../../categorias/data-access/categoria.service';
import { ProveedorService } from '../../../proveedores/data-access/proveedor.service';
import { Producto } from '../../../productos/models/producto.model';
import { InventarioService } from '../../data-access/inventario.service';

@Component({
  selector: 'app-bajo-stock-list-page',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    EmptyStateComponent,
    StatusBadgeComponent,
    StatCardComponent,
    UiButtonComponent,
    CurrencyMxPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header
        title="Productos bajo stock"
        subtitle="Productos que requieren reabastecimiento según su stock mínimo."
      />

      <div class="stat-grid stat-grid--compact">
        <app-stat-card label="Productos bajo stock" [value]="total()" iconName="alert" variant="warning" />
      </div>

      <div class="filter-toolbar">
        <select class="field-input" [value]="categoriaId() ?? ''" (change)="onCategoria($event)">
          <option value="">Todas las categorías</option>
          @for (c of categorias(); track c.id) {
            <option [value]="c.id">{{ c.etiqueta }}</option>
          }
        </select>
        <select class="field-input" [value]="proveedorFolio() ?? ''" (change)="onProveedor($event)">
          <option value="">Todos los proveedores</option>
          @for (p of proveedores(); track p.id) {
            <option [value]="p.id">{{ p.etiqueta }}</option>
          }
        </select>
        <button type="button" class="btn btn--ghost btn--sm" (click)="clearFilters()">Limpiar filtros</button>
      </div>

      @if (items().length === 0) {
        <app-empty-state message="No hay productos bajo stock con los filtros seleccionados." />
      } @else {
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Proveedor</th>
                <th>Stock actual</th>
                <th>Stock mínimo</th>
                <th>Precio venta</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (p of items(); track p.codigoInterno) {
                <tr>
                  <td><span class="code-pill">{{ p.codigoInterno }}</span></td>
                  <td>{{ p.nombre }}</td>
                  <td>{{ p.categoriaNombre }}</td>
                  <td>{{ p.proveedorNombre || '—' }}</td>
                  <td>
                    <app-status-badge [label]="'' + p.stockActual" variant="warning" />
                  </td>
                  <td>{{ p.stockMinimo }}</td>
                  <td>{{ p.precioVenta | currencyMx }}</td>
                  <td>
                    <div class="data-table__actions">
                      <app-ui-button variant="ghost" icon="eye" [iconOnly]="true" title="Ver producto" [routerLink]="['/productos', p.codigoInterno]" />
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
})
export class BajoStockListPage {
  private readonly service = inject(InventarioService);
  private readonly categoriaService = inject(CategoriaService);
  private readonly proveedorService = inject(ProveedorService);

  protected readonly items = signal<Producto[]>([]);
  protected readonly total = signal(0);
  protected readonly categoriaId = signal<number | null>(null);
  protected readonly proveedorFolio = signal<string | null>(null);
  protected readonly categorias = signal<Opcion[]>([]);
  protected readonly proveedores = signal<Opcion[]>([]);

  constructor() {
    this.categoriaService.opciones().subscribe((items) => this.categorias.set(items));
    this.proveedorService.opciones().subscribe((items) => this.proveedores.set(items));
    this.load();
  }

  onCategoria(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    this.categoriaId.set(val ? Number(val) : null);
    this.load();
  }

  onProveedor(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    this.proveedorFolio.set(val || null);
    this.load();
  }

  clearFilters(): void {
    this.categoriaId.set(null);
    this.proveedorFolio.set(null);
    this.load();
  }

  load(): void {
    this.service
      .bajoStock({
        categoriaId: this.categoriaId() ?? undefined,
        proveedorFolio: this.proveedorFolio() ?? undefined,
      })
      .subscribe((res) => {
        this.items.set(res.productos);
        this.total.set(res.total);
      });
  }
}
