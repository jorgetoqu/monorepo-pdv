import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogoService } from '../../../../core/data-access/catalogo.service';
import { CatalogoItem, Opcion } from '../../../../core/models/catalogo.model';
import { AuthService } from '../../../../core/auth/auth.service';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { UiButtonComponent } from '../../../../shared/ui/ui-button.component';
import { CurrencyMxPipe } from '../../../../shared/pipes/currency-mx.pipe';
import { DateTimeMxPipe } from '../../../../shared/pipes/date-time.pipe';
import { ProveedorService } from '../../../proveedores/data-access/proveedor.service';
import { CompraService } from '../../data-access/compra.service';
import { Compra } from '../../models/compra.model';

@Component({
  selector: 'app-compra-list-page',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    PaginationComponent,
    EmptyStateComponent,
    StatusBadgeComponent,
    CurrencyMxPipe,
    DateTimeMxPipe,
    UiButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header
        title="Compras"
        subtitle="Consulta y registra las compras a proveedores."
      >
        @if (auth.isAdmin()) {
          <a routerLink="nueva" class="btn btn--primary">+ Nueva compra</a>
        }
      </app-page-header>

      <div class="filter-toolbar">
        <select class="field-input" [value]="proveedorFolio() ?? ''" (change)="onProveedor($event)">
          <option value="">Todos los proveedores</option>
          @for (p of proveedores(); track p.id) {
            <option [value]="p.id">{{ p.etiqueta }}</option>
          }
        </select>
        <input class="field-input" type="date" [value]="fechaInicio()" (change)="onFechaInicio($event)" />
        <input class="field-input" type="date" [value]="fechaFin()" (change)="onFechaFin($event)" />
        <select class="field-input" [value]="estatusId() ?? ''" (change)="onEstatus($event)">
          <option value="">Todos los estatus</option>
          @for (e of estatus(); track e.id) {
            <option [value]="e.id">{{ e.valor }}</option>
          }
        </select>
        <button type="button" class="btn btn--ghost btn--sm" (click)="clearFilters()">Limpiar filtros</button>
      </div>

      @if (items().length === 0) {
        <app-empty-state message="¡Nada por aquí! Aún no tienes compras registradas." />
      } @else {
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Folio</th>
                <th>Proveedor</th>
                <th>Fecha compra</th>
                <th>Total</th>
                <th>Estatus</th>
                <th>Fecha registro</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (c of items(); track c.folio) {
                <tr>
                  <td><span class="code-pill">{{ c.folio }}</span></td>
                  <td>{{ c.proveedorNombre }}</td>
                  <td>{{ c.fechaCompra | dateTimeMx }}</td>
                  <td>{{ c.total | currencyMx }}</td>
                  <td>
                    <app-status-badge
                      [label]="c.estatusValor"
                      [variant]="c.estatusValor === 'Activa' ? 'success' : 'neutral'"
                    />
                  </td>
                  <td>{{ c.fechaRegistro | dateTimeMx }}</td>
                  <td>
                    <div class="data-table__actions">
                      <app-ui-button variant="ghost" icon="eye" [iconOnly]="true" title="Ver detalle" [routerLink]="[c.folio]" />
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
export class CompraListPage {
  private readonly service = inject(CompraService);
  private readonly proveedorService = inject(ProveedorService);
  private readonly catalogo = inject(CatalogoService);
  protected readonly auth = inject(AuthService);
  protected readonly pageSize = 20;

  protected readonly items = signal<Compra[]>([]);
  protected readonly page = signal(0);
  protected readonly totalPages = signal(0);
  protected readonly totalElements = signal(0);
  protected readonly proveedorFolio = signal<string | null>(null);
  protected readonly fechaInicio = signal('');
  protected readonly fechaFin = signal('');
  protected readonly estatusId = signal<number | null>(null);
  protected readonly proveedores = signal<Opcion[]>([]);
  protected readonly estatus = signal<CatalogoItem[]>([]);

  constructor() {
    this.proveedorService.opciones().subscribe((items) => this.proveedores.set(items));
    this.catalogo.listar('estatus-operacion').subscribe((items) => this.estatus.set(items));
    this.load(0);
  }

  onProveedor(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    this.proveedorFolio.set(val || null);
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

  onEstatus(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    this.estatusId.set(val ? Number(val) : null);
    this.load(0);
  }

  clearFilters(): void {
    this.proveedorFolio.set(null);
    this.fechaInicio.set('');
    this.fechaFin.set('');
    this.estatusId.set(null);
    this.load(0);
  }

  load(page: number): void {
    this.page.set(page);
    this.service
      .listar({
        page,
        size: this.pageSize,
        proveedorFolio: this.proveedorFolio() ?? undefined,
        fechaInicio: this.fechaInicio() || undefined,
        fechaFin: this.fechaFin() || undefined,
        estatusId: this.estatusId() ?? undefined,
      })
      .subscribe((res) => {
        this.items.set(res.content);
        this.totalPages.set(res.totalPages);
        this.totalElements.set(res.totalElements);
      });
  }
}
