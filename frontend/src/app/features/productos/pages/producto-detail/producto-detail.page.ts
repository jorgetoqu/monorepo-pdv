import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { ConfirmModalComponent } from '../../../../shared/components/confirm-modal/confirm-modal.component';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { CurrencyMxPipe } from '../../../../shared/pipes/currency-mx.pipe';
import { DateTimeMxPipe } from '../../../../shared/pipes/date-time.pipe';
import { InventarioService } from '../../../inventario/data-access/inventario.service';
import { Movimiento } from '../../../inventario/models/inventario.model';
import { ProductoService } from '../../data-access/producto.service';
import { HistorialPrecio, Producto } from '../../models/producto.model';

type Tab = 'detalle' | 'movimientos' | 'precios';

@Component({
  selector: 'app-producto-detail-page',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    StatusBadgeComponent,
    ConfirmModalComponent,
    EmptyStateComponent,
    CurrencyMxPipe,
    DateTimeMxPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      @if (producto()) {
        <app-page-header
          [title]="producto()!.nombre"
          [subtitle]="'Código ' + producto()!.codigoInterno"
        >
          @if (auth.isAdmin()) {
            <a [routerLink]="['/productos', producto()!.codigoInterno, 'editar']" class="btn btn--secondary">Editar</a>
            @if (producto()!.estatusValor === 'Activo') {
              <button type="button" class="btn btn--danger" (click)="showConfirm.set(true)">Baja lógica</button>
            }
            <a [routerLink]="['/productos', producto()!.codigoInterno, 'ajuste']" class="btn btn--primary">
              Ajustar inventario
            </a>
          }
        </app-page-header>

        <div class="panel">
          <div class="panel__tabs">
            <button type="button" class="panel__tab" [class.panel__tab--active]="tab() === 'detalle'" (click)="tab.set('detalle')">
              Detalle
            </button>
            <button type="button" class="panel__tab" [class.panel__tab--active]="tab() === 'movimientos'" (click)="selectTab('movimientos')">
              Movimientos
            </button>
            <button type="button" class="panel__tab" [class.panel__tab--active]="tab() === 'precios'" (click)="tab.set('precios')">
              Historial precios
            </button>
          </div>

          @if (tab() === 'detalle') {
            <div class="panel__body">
              <dl class="detail-grid">
                <dt>Código interno</dt><dd><span class="code-pill">{{ producto()!.codigoInterno }}</span></dd>
                <dt>Código de barras</dt><dd>{{ producto()!.codigoBarras || '—' }}</dd>
                <dt>Nombre</dt><dd>{{ producto()!.nombre }}</dd>
                <dt>Descripción</dt><dd>{{ producto()!.descripcion || '—' }}</dd>
                <dt>Categoría</dt><dd>{{ producto()!.categoriaNombre }}</dd>
                <dt>Proveedor sugerido</dt><dd>{{ producto()!.proveedorNombre || '—' }}</dd>
                <dt>Precio compra</dt><dd>{{ producto()!.precioCompra | currencyMx }}</dd>
                <dt>Precio venta</dt><dd>{{ producto()!.precioVenta | currencyMx }}</dd>
                <dt>Stock actual</dt><dd>{{ producto()!.stockActual }}</dd>
                <dt>Stock mínimo</dt><dd>{{ producto()!.stockMinimo }}</dd>
                <dt>Estatus</dt>
                <dd>
                  <app-status-badge
                    [label]="producto()!.estatusValor"
                    [variant]="producto()!.estatusValor === 'Activo' ? 'success' : 'neutral'"
                  />
                </dd>
                <dt>Fecha registro</dt><dd>{{ producto()!.fechaRegistro | dateTimeMx }}</dd>
                <dt>Registró</dt><dd>{{ producto()!.registroPor }}</dd>
              </dl>
            </div>
          }

          @if (tab() === 'movimientos') {
            @if (movimientos().length === 0) {
              <div class="panel__body">
                <app-empty-state message="Este producto no tiene movimientos registrados." />
              </div>
            } @else {
              <div class="panel__body panel__body--flush">
                <div class="table-wrap" style="border: none; box-shadow: none; border-radius: 0">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Folio</th>
                        <th>Tipo</th>
                        <th>Cantidad</th>
                        <th>Existencia anterior</th>
                        <th>Existencia nueva</th>
                        <th>Fecha</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (m of movimientos(); track m.folio) {
                        <tr>
                          <td><span class="code-pill">{{ m.folio }}</span></td>
                          <td>{{ m.tipoMovimientoValor }}</td>
                          <td>{{ m.cantidad }}</td>
                          <td>{{ m.existenciaAnterior }}</td>
                          <td>{{ m.existenciaNueva }}</td>
                          <td>{{ m.fechaRegistro | dateTimeMx }}</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            }
          }

          @if (tab() === 'precios') {
            @if (historial().length === 0) {
              <div class="panel__body">
                <app-empty-state message="Este producto no tiene cambios de precio registrados." />
              </div>
            } @else {
              <div class="panel__body panel__body--flush">
                <div class="table-wrap" style="border: none; box-shadow: none; border-radius: 0">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Precio compra anterior</th>
                        <th>Precio compra nuevo</th>
                        <th>Precio venta anterior</th>
                        <th>Precio venta nuevo</th>
                        <th>Fecha</th>
                        <th>Usuario</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (h of historial(); track h.id) {
                        <tr>
                          <td>{{ h.precioCompraAnterior != null ? (h.precioCompraAnterior | currencyMx) : '—' }}</td>
                          <td>{{ h.precioCompraNuevo != null ? (h.precioCompraNuevo | currencyMx) : '—' }}</td>
                          <td>{{ h.precioVentaAnterior != null ? (h.precioVentaAnterior | currencyMx) : '—' }}</td>
                          <td>{{ h.precioVentaNuevo != null ? (h.precioVentaNuevo | currencyMx) : '—' }}</td>
                          <td>{{ h.fechaRegistro | dateTimeMx }}</td>
                          <td>{{ h.registroPor }}</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            }
          }
        </div>
      }
      <app-confirm-modal
        [open]="showConfirm()"
        title="Confirmar baja lógica"
        message="¿Desea dar de baja este producto? No aparecerá en nuevos registros."
        confirmLabel="Confirmar"
        (confirm)="deactivate()"
        (cancel)="showConfirm.set(false)"
      />
    </div>
  `,
})
export class ProductoDetailPage {
  private readonly service = inject(ProductoService);
  private readonly inventarioService = inject(InventarioService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthService);

  protected readonly producto = signal<Producto | null>(null);
  protected readonly historial = signal<HistorialPrecio[]>([]);
  protected readonly movimientos = signal<Movimiento[]>([]);
  protected readonly tab = signal<Tab>('detalle');
  protected readonly showConfirm = signal(false);
  private readonly codigo = this.route.snapshot.paramMap.get('codigo')!;

  constructor() {
    this.service.obtener(this.codigo).subscribe(({ producto, historialPrecios }) => {
      this.producto.set(producto);
      this.historial.set(historialPrecios);
    });
  }

  selectTab(t: Tab): void {
    this.tab.set(t);
    if (t === 'movimientos' && this.movimientos().length === 0) {
      this.inventarioService
        .movimientos({ productoCodigo: this.codigo, page: 0, size: 100 })
        .subscribe((res) => this.movimientos.set(res.content));
    }
  }

  deactivate(): void {
    const p = this.producto();
    if (!p) return;
    this.service.cambiarEstatus(p.codigoInterno, 2).subscribe(() => {
      this.showConfirm.set(false);
      void this.router.navigate(['/productos']);
    });
  }
}
