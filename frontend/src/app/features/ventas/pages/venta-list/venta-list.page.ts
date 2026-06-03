import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogoService } from '../../../../core/data-access/catalogo.service';
import { CatalogoItem } from '../../../../core/models/catalogo.model';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { UiButtonComponent } from '../../../../shared/ui/ui-button.component';
import { CurrencyMxPipe } from '../../../../shared/pipes/currency-mx.pipe';
import { DateTimeMxPipe } from '../../../../shared/pipes/date-time.pipe';
import { VentaService } from '../../data-access/venta.service';
import { Venta } from '../../models/venta.model';

@Component({
  selector: 'app-venta-list-page',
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
        title="Ventas"
        subtitle="Historial de ventas registradas en el punto de venta."
      >
        <a routerLink="nueva" class="btn btn--primary">+ Nueva venta</a>
      </app-page-header>

      <div class="filter-toolbar">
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
        <app-empty-state message="¡Nada por aquí! Aún no tienes ventas registradas." />
      } @else {
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Folio</th>
                <th>Fecha venta</th>
                <th>Método pago</th>
                <th>Total</th>
                <th>Estatus</th>
                <th>Registró</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (v of items(); track v.folio) {
                <tr>
                  <td><span class="code-pill">{{ v.folio }}</span></td>
                  <td>{{ v.fechaVenta | dateTimeMx }}</td>
                  <td>{{ v.metodoPagoValor }}</td>
                  <td>{{ v.total | currencyMx }}</td>
                  <td>
                    <app-status-badge
                      [label]="v.estatusValor"
                      [variant]="v.estatusValor === 'Activa' ? 'success' : 'neutral'"
                    />
                  </td>
                  <td>{{ v.registroPor }}</td>
                  <td>
                    <div class="data-table__actions">
                      <app-ui-button variant="ghost" icon="eye" [iconOnly]="true" title="Ver detalle" [routerLink]="[v.folio]" />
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
export class VentaListPage {
  private readonly service = inject(VentaService);
  private readonly catalogo = inject(CatalogoService);
  protected readonly pageSize = 20;

  protected readonly items = signal<Venta[]>([]);
  protected readonly page = signal(0);
  protected readonly totalPages = signal(0);
  protected readonly totalElements = signal(0);
  protected readonly fechaInicio = signal('');
  protected readonly fechaFin = signal('');
  protected readonly estatusId = signal<number | null>(null);
  protected readonly estatus = signal<CatalogoItem[]>([]);

  constructor() {
    this.catalogo.listar('estatus-operacion').subscribe((items) => this.estatus.set(items));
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
