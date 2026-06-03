import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../../../shared/components/stat-card/stat-card.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { UiButtonComponent } from '../../../../shared/ui/ui-button.component';
import { CurrencyMxPipe } from '../../../../shared/pipes/currency-mx.pipe';
import { DateTimeMxPipe } from '../../../../shared/pipes/date-time.pipe';
import { ReporteService } from '../../data-access/reporte.service';
import { Venta } from '../../../ventas/models/venta.model';

@Component({
  selector: 'app-ventas-dia-page',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    EmptyStateComponent,
    StatusBadgeComponent,
    StatCardComponent,
    UiButtonComponent,
    CurrencyMxPipe,
    DateTimeMxPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header
        title="Ventas del día"
        subtitle="Resumen de ventas registradas en la fecha seleccionada."
      />

      <div class="filter-toolbar">
        <input class="field-input" type="date" [value]="fecha()" (change)="onFecha($event)" />
      </div>

      <div class="stat-grid stat-grid--compact">
        <app-stat-card label="Total vendido" [value]="totalVentas() | currencyMx" iconName="dollar" variant="primary" />
        <app-stat-card label="Cantidad de ventas" [value]="cantidadVentas()" iconName="cart" variant="info" />
      </div>

      @if (ventas().length === 0) {
        <app-empty-state message="No hay ventas registradas para la fecha seleccionada." />
      } @else {
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Folio</th>
                <th>Fecha</th>
                <th>Método pago</th>
                <th>Total</th>
                <th>Estatus</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (v of ventas(); track v.folio) {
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
                  <td>
                    <div class="data-table__actions">
                      <app-ui-button variant="ghost" icon="eye" [iconOnly]="true" title="Ver detalle" [routerLink]="['/ventas', v.folio]" />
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
export class VentasDiaPage {
  private readonly service = inject(ReporteService);

  protected readonly fecha = signal(new Date().toISOString().slice(0, 10));
  protected readonly totalVentas = signal(0);
  protected readonly cantidadVentas = signal(0);
  protected readonly ventas = signal<Venta[]>([]);

  constructor() {
    this.load();
  }

  onFecha(event: Event): void {
    this.fecha.set((event.target as HTMLInputElement).value);
    this.load();
  }

  load(): void {
    this.service.ventasDia({ fecha: this.fecha() }).subscribe((res) => {
      this.totalVentas.set(res.totalVentas);
      this.cantidadVentas.set(res.cantidadVentas);
      this.ventas.set(res.ventas);
    });
  }
}
