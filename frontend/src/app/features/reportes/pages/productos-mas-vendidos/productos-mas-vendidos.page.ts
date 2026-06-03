import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { CurrencyMxPipe } from '../../../../shared/pipes/currency-mx.pipe';
import { ReporteService } from '../../data-access/reporte.service';
import { ProductoMasVendido } from '../../models/reporte.model';

@Component({
  selector: 'app-productos-mas-vendidos-page',
  standalone: true,
  imports: [PageHeaderComponent, EmptyStateComponent, CurrencyMxPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header
        title="Productos más vendidos"
        subtitle="Ranking de productos por cantidad vendida en el periodo."
      />

      <div class="filter-toolbar">
        <input class="field-input" type="date" [value]="fechaInicio()" (change)="onFechaInicio($event)" />
        <input class="field-input" type="date" [value]="fechaFin()" (change)="onFechaFin($event)" />
        <input
          class="field-input"
          type="number"
          min="1"
          max="50"
          placeholder="Top N"
          [value]="limite()"
          (change)="onLimite($event)"
        />
        <button type="button" class="btn btn--ghost btn--sm" (click)="clearFilters()">Limpiar filtros</button>
      </div>

      @if (items().length === 0) {
        <app-empty-state message="No hay datos de ventas para el periodo seleccionado." />
      } @else {
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Código</th>
                <th>Producto</th>
                <th>Cantidad vendida</th>
                <th>Monto total</th>
              </tr>
            </thead>
            <tbody>
              @for (p of items(); track p.productoCodigo; let i = $index) {
                <tr>
                  <td><span class="code-pill">{{ i + 1 }}</span></td>
                  <td><span class="code-pill">{{ p.productoCodigo }}</span></td>
                  <td>{{ p.productoNombre }}</td>
                  <td>{{ p.cantidadVendida }}</td>
                  <td>{{ p.montoTotal | currencyMx }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
})
export class ProductosMasVendidosPage {
  private readonly service = inject(ReporteService);

  protected readonly fechaInicio = signal('');
  protected readonly fechaFin = signal('');
  protected readonly limite = signal(10);
  protected readonly items = signal<ProductoMasVendido[]>([]);

  constructor() {
    this.load();
  }

  onFechaInicio(event: Event): void {
    this.fechaInicio.set((event.target as HTMLInputElement).value);
    this.load();
  }

  onFechaFin(event: Event): void {
    this.fechaFin.set((event.target as HTMLInputElement).value);
    this.load();
  }

  onLimite(event: Event): void {
    this.limite.set(Number((event.target as HTMLInputElement).value) || 10);
    this.load();
  }

  clearFilters(): void {
    this.fechaInicio.set('');
    this.fechaFin.set('');
    this.limite.set(10);
    this.load();
  }

  load(): void {
    this.service
      .productosMasVendidos({
        fechaInicio: this.fechaInicio() || undefined,
        fechaFin: this.fechaFin() || undefined,
        limite: this.limite(),
      })
      .subscribe((items) => this.items.set(items));
  }
}
