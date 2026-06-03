import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { CatalogoService } from '../../../../core/data-access/catalogo.service';
import { CatalogoItem, Opcion } from '../../../../core/models/catalogo.model';
import { AuthService } from '../../../../core/auth/auth.service';
import { CategoriaService } from '../../../categorias/data-access/categoria.service';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { StatCardComponent } from '../../../../shared/components/stat-card/stat-card.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { CurrencyMxPipe } from '../../../../shared/pipes/currency-mx.pipe';
import { UiButtonComponent } from '../../../../shared/ui/ui-button.component';
import { UiIconComponent } from '../../../../shared/ui/ui-icon.component';
import { ProductoService } from '../../data-access/producto.service';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-producto-list-page',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    PaginationComponent,
    EmptyStateComponent,
    StatusBadgeComponent,
    StatCardComponent,
    UiButtonComponent,
    UiIconComponent,
    CurrencyMxPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header
        title="Productos"
        subtitle="Administra el catálogo de productos, existencias y precios de venta."
      >
        @if (auth.isAdmin()) {
          <a routerLink="nueva" class="btn btn--primary">+ Nuevo producto</a>
        }
      </app-page-header>

      <div class="stat-grid">
        <app-stat-card label="Total productos" [value]="stats().total" iconName="box" variant="primary" />
        <app-stat-card label="Activos" [value]="stats().activos" iconName="check" variant="success" hint="Disponibles en venta" />
        <app-stat-card label="Bajo stock" [value]="stats().bajoStock" iconName="alert" variant="warning" hint="Requieren reabastecimiento" />
        <app-stat-card
          label="Valor inventario"
          [value]="stats().valorInventario | currencyMx"
          iconName="dollar"
          variant="purple"
          hint="Precio venta × stock"
        />
        <app-stat-card label="Categorías" [value]="stats().categorias" iconName="tag" variant="info" />
      </div>

      <div class="filter-toolbar">
        <input
          class="field-input field-input--search filter-toolbar__search"
          placeholder="Buscar por nombre o código…"
          [value]="busqueda()"
          (input)="onSearch($event)"
        />
        <select class="field-input" [value]="categoriaId() ?? ''" (change)="onCategoria($event)">
          <option value="">Todas las categorías</option>
          @for (c of categorias(); track c.id) {
            <option [value]="c.id">{{ c.etiqueta }}</option>
          }
        </select>
        <select class="field-input" [value]="estatusId() ?? ''" (change)="onEstatus($event)">
          <option value="">Todos los estados</option>
          @for (e of estatus(); track e.id) {
            <option [value]="e.id">{{ e.valor }}</option>
          }
        </select>
        <label class="filter-toolbar__checkbox">
          <input type="checkbox" [checked]="bajoStock()" (change)="onBajoStock($event)" />
          Solo bajo stock
        </label>
        <button type="button" class="btn btn--ghost btn--sm" (click)="clearFilters()">Limpiar filtros</button>
      </div>

      @if (items().length === 0) {
        <app-empty-state message="¡Nada por aquí! Aún no tienes productos registrados, puedes crear el primero con el botón Nuevo producto." />
      } @else {
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Stock</th>
                <th>Precio</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (p of items(); track p.codigoInterno) {
                <tr>
                  <td><span class="code-pill">{{ p.codigoInterno }}</span></td>
                  <td>
                    <div class="product-cell">
                      <span class="product-cell__thumb"><app-ui-icon name="box" size="sm" /></span>
                      <span class="product-cell__name">{{ p.nombre }}</span>
                    </div>
                  </td>
                  <td>{{ p.categoriaNombre }}</td>
                  <td>
                    <span
                      class="stock-cell__value"
                      [class.stock-cell__value--ok]="!p.bajoStock"
                      [class.stock-cell__value--low]="p.bajoStock"
                    >
                      {{ p.stockActual }}
                    </span>
                    <span class="stock-cell__min">Mín. {{ p.stockMinimo }}</span>
                  </td>
                  <td>{{ p.precioVenta | currencyMx }}</td>
                  <td>
                    @if (p.bajoStock && p.estatusValor === 'Activo') {
                      <app-status-badge label="Bajo stock" variant="warning" />
                    } @else {
                      <app-status-badge
                        [label]="p.estatusValor"
                        [variant]="p.estatusValor === 'Activo' ? 'success' : 'neutral'"
                      />
                    }
                  </td>
                  <td>
                    <div class="data-table__actions">
                      <app-ui-button variant="ghost" icon="eye" [iconOnly]="true" title="Ver detalle" [routerLink]="[p.codigoInterno]" />
                      @if (auth.isAdmin()) {
                        <app-ui-button variant="ghost" icon="edit" [iconOnly]="true" title="Editar" [routerLink]="[p.codigoInterno, 'editar']" />
                        <app-ui-button variant="ghost" icon="box" [iconOnly]="true" title="Ajustar stock" [routerLink]="[p.codigoInterno, 'ajuste']" />
                      }
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
          <app-pagination
            [page]="page()"
            [totalPages]="totalPages()"
            [totalElements]="totalElements()"
            [pageSize]="pageSize"
            (pageChange)="load($event)"
          />
        </div>
      }
    </div>
  `,
})
export class ProductoListPage {
  private readonly service = inject(ProductoService);
  private readonly categoriaService = inject(CategoriaService);
  private readonly catalogo = inject(CatalogoService);
  protected readonly auth = inject(AuthService);
  protected readonly pageSize = 20;

  protected readonly items = signal<Producto[]>([]);
  protected readonly page = signal(0);
  protected readonly totalPages = signal(0);
  protected readonly totalElements = signal(0);
  protected readonly busqueda = signal('');
  protected readonly estatusId = signal<number | null>(null);
  protected readonly categoriaId = signal<number | null>(null);
  protected readonly bajoStock = signal(false);
  protected readonly estatus = signal<CatalogoItem[]>([]);
  protected readonly categorias = signal<Opcion[]>([]);
  protected readonly stats = signal({
    total: 0,
    activos: 0,
    bajoStock: 0,
    valorInventario: 0,
    categorias: 0,
  });

  constructor() {
    this.catalogo.listar('estatus-general').subscribe((items) => this.estatus.set(items));
    this.categoriaService.opciones().subscribe((items) => this.categorias.set(items));
    this.loadStats();
    this.load(0);
  }

  onSearch(event: Event): void {
    this.busqueda.set((event.target as HTMLInputElement).value);
    this.load(0);
  }

  onEstatus(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    this.estatusId.set(val ? Number(val) : null);
    this.load(0);
  }

  onCategoria(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    this.categoriaId.set(val ? Number(val) : null);
    this.load(0);
  }

  onBajoStock(event: Event): void {
    this.bajoStock.set((event.target as HTMLInputElement).checked);
    this.load(0);
  }

  clearFilters(): void {
    this.busqueda.set('');
    this.estatusId.set(null);
    this.categoriaId.set(null);
    this.bajoStock.set(false);
    this.load(0);
  }

  load(page: number): void {
    this.page.set(page);
    this.service
      .listar({
        page,
        size: this.pageSize,
        busqueda: this.busqueda() || undefined,
        estatusId: this.estatusId() ?? undefined,
        categoriaId: this.categoriaId() ?? undefined,
        bajoStock: this.bajoStock() || undefined,
      })
      .subscribe((res) => {
        this.items.set(res.content);
        this.totalPages.set(res.totalPages);
        this.totalElements.set(res.totalElements);
      });
  }

  private loadStats(): void {
    forkJoin({
      total: this.service.listar({ page: 0, size: 1 }),
      activos: this.service.listar({ page: 0, size: 1, estatusId: 1 }),
      bajo: this.service.listar({ page: 0, size: 1, bajoStock: true }),
      valor: this.service.listar({ page: 0, size: 100, estatusId: 1 }),
      cats: this.categoriaService.listar({ page: 0, size: 1 }),
    }).subscribe(({ total, activos, bajo, valor, cats }) => {
      const valorSum = valor.content.reduce((acc, p) => acc + p.precioVenta * p.stockActual, 0);
      this.stats.set({
        total: total.totalElements,
        activos: activos.totalElements,
        bajoStock: bajo.totalElements,
        valorInventario: valorSum,
        categorias: cats.totalElements,
      });
    });
  }
}
