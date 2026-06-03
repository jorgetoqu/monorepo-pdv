import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { CurrencyMxPipe } from '../../../../shared/pipes/currency-mx.pipe';
import { UiButtonComponent } from '../../../../shared/ui/ui-button.component';
import { CuponService } from '../../data-access/cupon.service';
import { Cupon } from '../../models/cupon.model';

@Component({
  selector: 'app-cupon-list-page',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    PaginationComponent,
    EmptyStateComponent,
    StatusBadgeComponent,
    UiButtonComponent,
    CurrencyMxPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header title="Cupones" subtitle="Descuentos para el punto de venta.">
        <a routerLink="nuevo" class="btn btn--primary">+ Nuevo cupón</a>
      </app-page-header>
      @if (items().length === 0) {
        <app-empty-state message="No hay cupones registrados." />
      } @else {
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Tipo</th>
                <th>Valor</th>
                <th>Vigencia</th>
                <th>Usos</th>
                <th>Estatus</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (c of items(); track c.id) {
                <tr>
                  <td><span class="code-pill">{{ c.codigo }}</span></td>
                  <td>{{ c.tipo === 'PORCENTAJE' ? 'Porcentaje' : 'Monto fijo' }}</td>
                  <td>{{ c.tipo === 'PORCENTAJE' ? c.valor + '%' : (c.valor | currencyMx) }}</td>
                  <td>{{ c.fechaInicio }} — {{ c.fechaFin }}</td>
                  <td>{{ c.usosActuales }}{{ c.usosMaximos ? ' / ' + c.usosMaximos : '' }}</td>
                  <td>
                    <app-status-badge
                      [label]="c.estatusValor"
                      [variant]="c.estatusValor === 'Activo' ? 'success' : 'neutral'"
                    />
                  </td>
                  <td>
                    <app-ui-button variant="ghost" icon="edit" [iconOnly]="true" title="Editar" [routerLink]="[c.id, 'editar']" />
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <app-pagination [page]="page()" [totalPages]="totalPages()" (pageChange)="goPage($event)" />
      }
    </div>
  `,
})
export class CuponListPage {
  private readonly service = inject(CuponService);

  protected readonly items = signal<Cupon[]>([]);
  protected readonly page = signal(0);
  protected readonly totalPages = signal(0);

  constructor() {
    this.load();
  }

  protected goPage(p: number): void {
    this.page.set(p);
    this.load();
  }

  private load(): void {
    this.service.listar({ page: this.page(), size: 20 }).subscribe((res) => {
      this.items.set(res.content);
      this.totalPages.set(res.totalPages);
    });
  }
}
