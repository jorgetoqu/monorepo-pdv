import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { ConfirmModalComponent } from '../../../../shared/components/confirm-modal/confirm-modal.component';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { UiButtonComponent } from '../../../../shared/ui/ui-button.component';
import { CurrencyMxPipe } from '../../../../shared/pipes/currency-mx.pipe';
import { DateTimeMxPipe } from '../../../../shared/pipes/date-time.pipe';
import { CompraService } from '../../../compras/data-access/compra.service';
import { Compra } from '../../../compras/models/compra.model';
import { ProductoService } from '../../../productos/data-access/producto.service';
import { Producto } from '../../../productos/models/producto.model';
import { ProveedorService } from '../../data-access/proveedor.service';
import { Proveedor } from '../../models/proveedor.model';

type Tab = 'detalle' | 'productos' | 'compras';

@Component({
  selector: 'app-proveedor-detail-page',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    StatusBadgeComponent,
    ConfirmModalComponent,
    EmptyStateComponent,
    DateTimeMxPipe,
    CurrencyMxPipe,
    UiButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      @if (item()) {
        <app-page-header
          [title]="item()!.nombreComercial"
          [subtitle]="'Folio ' + item()!.folio"
        >
          @if (auth.isAdmin()) {
            <a [routerLink]="['/proveedores', item()!.folio, 'editar']" class="btn btn--secondary">Editar</a>
            @if (item()!.estatusValor === 'Activo') {
              <button type="button" class="btn btn--danger" (click)="showConfirm.set(true)">Baja lógica</button>
            }
          }
        </app-page-header>

        <div class="panel">
          <div class="panel__tabs">
            <button type="button" class="panel__tab" [class.panel__tab--active]="tab() === 'detalle'" (click)="tab.set('detalle')">
              Detalle
            </button>
            <button type="button" class="panel__tab" [class.panel__tab--active]="tab() === 'productos'" (click)="selectTab('productos')">
              Productos relacionados
            </button>
            <button type="button" class="panel__tab" [class.panel__tab--active]="tab() === 'compras'" (click)="selectTab('compras')">
              Compras
            </button>
          </div>

          @if (tab() === 'detalle') {
            <div class="panel__body">
              <dl class="detail-grid">
                <dt>Folio</dt><dd><span class="code-pill">{{ item()!.folio }}</span></dd>
                <dt>Nombre comercial</dt><dd>{{ item()!.nombreComercial }}</dd>
                <dt>Razón social</dt><dd>{{ item()!.razonSocial || '—' }}</dd>
                <dt>Teléfono</dt><dd>{{ item()!.telefono || '—' }}</dd>
                <dt>Correo</dt><dd>{{ item()!.email || '—' }}</dd>
                <dt>Contacto principal</dt><dd>{{ item()!.contactoPrincipal || '—' }}</dd>
                <dt>Dirección</dt><dd>{{ item()!.direccion || '—' }}</dd>
                <dt>Estatus</dt>
                <dd>
                  <app-status-badge
                    [label]="item()!.estatusValor"
                    [variant]="item()!.estatusValor === 'Activo' ? 'success' : 'neutral'"
                  />
                </dd>
                <dt>Fecha registro</dt><dd>{{ item()!.fechaRegistro | dateTimeMx }}</dd>
                <dt>Registró</dt><dd>{{ item()!.registroPor }}</dd>
              </dl>
            </div>
          }

          @if (tab() === 'productos') {
            @if (productos().length === 0) {
              <div class="panel__body">
                <app-empty-state message="Este proveedor no tiene productos relacionados." />
              </div>
            } @else {
              <div class="panel__body panel__body--flush">
                <div class="table-wrap" style="border: none; box-shadow: none; border-radius: 0">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Código</th>
                        <th>Nombre</th>
                        <th>Stock</th>
                        <th>Precio venta</th>
                        <th>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (p of productos(); track p.codigoInterno) {
                        <tr>
                          <td><span class="code-pill">{{ p.codigoInterno }}</span></td>
                          <td>{{ p.nombre }}</td>
                          <td>{{ p.stockActual }}</td>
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
              </div>
            }
          }

          @if (tab() === 'compras') {
            @if (compras().length === 0) {
              <div class="panel__body">
                <app-empty-state message="Este proveedor no tiene compras registradas." />
              </div>
            } @else {
              <div class="panel__body panel__body--flush">
                <div class="table-wrap" style="border: none; box-shadow: none; border-radius: 0">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th>Folio</th>
                        <th>Fecha compra</th>
                        <th>Total</th>
                        <th>Estatus</th>
                        <th>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (c of compras(); track c.folio) {
                        <tr>
                          <td><span class="code-pill">{{ c.folio }}</span></td>
                          <td>{{ c.fechaCompra | dateTimeMx }}</td>
                          <td>{{ c.total | currencyMx }}</td>
                          <td>
                            <app-status-badge
                              [label]="c.estatusValor"
                              [variant]="c.estatusValor === 'Activa' ? 'success' : 'neutral'"
                            />
                          </td>
                          <td>
                            <div class="data-table__actions">
                              <app-ui-button variant="ghost" icon="eye" [iconOnly]="true" title="Ver compra" [routerLink]="['/compras', c.folio]" />
                            </div>
                          </td>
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
        message="¿Desea dar de baja este proveedor? No aparecerá en nuevos registros."
        confirmLabel="Confirmar"
        (confirm)="deactivate()"
        (cancel)="showConfirm.set(false)"
      />
    </div>
  `,
})
export class ProveedorDetailPage {
  private readonly service = inject(ProveedorService);
  private readonly productoService = inject(ProductoService);
  private readonly compraService = inject(CompraService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthService);

  protected readonly item = signal<Proveedor | null>(null);
  protected readonly tab = signal<Tab>('detalle');
  protected readonly productos = signal<Producto[]>([]);
  protected readonly compras = signal<Compra[]>([]);
  protected readonly showConfirm = signal(false);
  private readonly folio = this.route.snapshot.paramMap.get('folio')!;

  constructor() {
    this.service.obtener(this.folio).subscribe((p) => this.item.set(p));
  }

  selectTab(t: Tab): void {
    this.tab.set(t);
    if (t === 'productos' && this.productos().length === 0) {
      this.productoService
        .listar({ proveedorFolio: this.folio, page: 0, size: 100 })
        .subscribe((res) => this.productos.set(res.content));
    }
    if (t === 'compras' && this.compras().length === 0) {
      this.compraService
        .listar({ proveedorFolio: this.folio, page: 0, size: 100 })
        .subscribe((res) => this.compras.set(res.content));
    }
  }

  deactivate(): void {
    const p = this.item();
    if (!p) return;
    this.service.cambiarEstatus(p.folio, 2).subscribe(() => {
      this.showConfirm.set(false);
      void this.router.navigate(['/proveedores']);
    });
  }
}
