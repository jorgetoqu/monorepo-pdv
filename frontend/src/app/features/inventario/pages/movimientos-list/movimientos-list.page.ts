import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogoService } from '../../../../core/data-access/catalogo.service';
import { CatalogoItem, Opcion } from '../../../../core/models/catalogo.model';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { DateTimeMxPipe } from '../../../../shared/pipes/date-time.pipe';
import { ProductoService } from '../../../productos/data-access/producto.service';
import { InventarioService } from '../../data-access/inventario.service';
import { Movimiento } from '../../models/inventario.model';

@Component({
  selector: 'app-movimientos-list-page',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    PaginationComponent,
    EmptyStateComponent,
    DateTimeMxPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header
        title="Movimientos de inventario"
        subtitle="Consulta entradas, salidas y ajustes de existencias."
      />

      <div class="filter-toolbar">
        <select class="field-input" [value]="productoCodigo() ?? ''" (change)="onProducto($event)">
          <option value="">Todos los productos</option>
          @for (p of productos(); track p.id) {
            <option [value]="p.id">{{ p.etiqueta }}</option>
          }
        </select>
        <select class="field-input" [value]="tipoMovimientoId() ?? ''" (change)="onTipo($event)">
          <option value="">Todos los tipos</option>
          @for (t of tipos(); track t.id) {
            <option [value]="t.id">{{ t.valor }}</option>
          }
        </select>
        <input class="field-input" type="date" [value]="fechaInicio()" (change)="onFechaInicio($event)" />
        <input class="field-input" type="date" [value]="fechaFin()" (change)="onFechaFin($event)" />
        <input
          class="field-input filter-toolbar__search"
          placeholder="Filtrar por usuario…"
          [value]="usuario()"
          (input)="onUsuario($event)"
        />
        <button type="button" class="btn btn--ghost btn--sm" (click)="clearFilters()">Limpiar filtros</button>
      </div>

      @if (items().length === 0) {
        <app-empty-state message="No se encontraron movimientos con los filtros seleccionados." />
      } @else {
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Folio</th>
                <th>Producto</th>
                <th>Tipo</th>
                <th>Cantidad</th>
                <th>Exist. anterior</th>
                <th>Exist. nueva</th>
                <th>Referencia</th>
                <th>Fecha</th>
                <th>Usuario</th>
              </tr>
            </thead>
            <tbody>
              @for (m of items(); track m.folio) {
                <tr>
                  <td><span class="code-pill">{{ m.folio }}</span></td>
                  <td>
                    <a [routerLink]="['/productos', m.productoCodigo]" class="link-inline">{{ m.productoNombre }}</a>
                  </td>
                  <td>{{ m.tipoMovimientoValor }}</td>
                  <td>{{ m.cantidad }}</td>
                  <td>{{ m.existenciaAnterior }}</td>
                  <td>{{ m.existenciaNueva }}</td>
                  <td>{{ m.referencia || '—' }}</td>
                  <td>{{ m.fechaRegistro | dateTimeMx }}</td>
                  <td>{{ m.registroPor }}</td>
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
export class MovimientosListPage {
  private readonly service = inject(InventarioService);
  private readonly productoService = inject(ProductoService);
  private readonly catalogo = inject(CatalogoService);
  protected readonly pageSize = 20;

  protected readonly items = signal<Movimiento[]>([]);
  protected readonly page = signal(0);
  protected readonly totalPages = signal(0);
  protected readonly totalElements = signal(0);
  protected readonly productoCodigo = signal<string | null>(null);
  protected readonly tipoMovimientoId = signal<number | null>(null);
  protected readonly fechaInicio = signal('');
  protected readonly fechaFin = signal('');
  protected readonly usuario = signal('');
  protected readonly productos = signal<Opcion[]>([]);
  protected readonly tipos = signal<CatalogoItem[]>([]);

  constructor() {
    this.productoService.opciones().subscribe((items) => this.productos.set(items));
    this.catalogo.listar('tipo-movimiento').subscribe((items) => this.tipos.set(items));
    this.load(0);
  }

  onProducto(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    this.productoCodigo.set(val || null);
    this.load(0);
  }

  onTipo(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    this.tipoMovimientoId.set(val ? Number(val) : null);
    this.load(0);
  }

  onFechaInicio(event: Event): void {
    this.fechaInicio.set((event.target as HTMLInputElement).value);
    this.load(0);
  }

  onFechaFin(event: Event): void {
    this.fechaFin.set((event.target as HTMLInputElement).value);
    this.load(0);
  }

  onUsuario(event: Event): void {
    this.usuario.set((event.target as HTMLInputElement).value);
    this.load(0);
  }

  clearFilters(): void {
    this.productoCodigo.set(null);
    this.tipoMovimientoId.set(null);
    this.fechaInicio.set('');
    this.fechaFin.set('');
    this.usuario.set('');
    this.load(0);
  }

  load(page: number): void {
    this.page.set(page);
    this.service
      .movimientos({
        page,
        size: this.pageSize,
        productoCodigo: this.productoCodigo() ?? undefined,
        tipoMovimientoId: this.tipoMovimientoId() ?? undefined,
        fechaInicio: this.fechaInicio() || undefined,
        fechaFin: this.fechaFin() || undefined,
        usuario: this.usuario() || undefined,
      })
      .subscribe((res) => {
        this.items.set(res.content);
        this.totalPages.set(res.totalPages);
        this.totalElements.set(res.totalElements);
      });
  }
}
