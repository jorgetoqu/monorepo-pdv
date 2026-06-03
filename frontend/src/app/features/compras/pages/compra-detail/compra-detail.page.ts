import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { ConfirmModalComponent } from '../../../../shared/components/confirm-modal/confirm-modal.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { CurrencyMxPipe } from '../../../../shared/pipes/currency-mx.pipe';
import { DateTimeMxPipe } from '../../../../shared/pipes/date-time.pipe';
import { CompraService } from '../../data-access/compra.service';
import { Compra } from '../../models/compra.model';

@Component({
  selector: 'app-compra-detail-page',
  standalone: true,
  imports: [
    PageHeaderComponent,
    StatusBadgeComponent,
    ConfirmModalComponent,
    CurrencyMxPipe,
    DateTimeMxPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      @if (item()) {
        <app-page-header [title]="item()!.folio" subtitle="Detalle de compra a proveedor">
          @if (auth.isAdmin() && item()!.estatusValor === 'Activa') {
            <button type="button" class="btn btn--danger" (click)="showConfirm.set(true)">Cancelar compra</button>
          }
        </app-page-header>

        <div class="card form-card">
          <dl class="detail-grid">
            <dt>Proveedor</dt><dd>{{ item()!.proveedorNombre }}</dd>
            <dt>Fecha compra</dt><dd>{{ item()!.fechaCompra | dateTimeMx }}</dd>
            <dt>Referencia</dt><dd>{{ item()!.referencia || '—' }}</dd>
            <dt>Total</dt><dd>{{ item()!.total | currencyMx }}</dd>
            <dt>Estatus</dt>
            <dd>
              <app-status-badge
                [label]="item()!.estatusValor"
                [variant]="item()!.estatusValor === 'Activa' ? 'success' : 'neutral'"
              />
            </dd>
            <dt>Fecha registro</dt><dd>{{ item()!.fechaRegistro | dateTimeMx }}</dd>
            <dt>Registró</dt><dd>{{ item()!.registroPor }}</dd>
          </dl>
        </div>

        <div class="panel" style="margin-top: 1rem">
          <div class="panel__body panel__body--flush">
            <h3 class="form-section-title" style="padding: 1.25rem 1.25rem 0; border: none">Productos comprados</h3>
            <div class="table-wrap" style="border: none; box-shadow: none; border-radius: 0">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Costo unitario</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  @for (d of item()!.detalles; track d.productoCodigo) {
                    <tr>
                      <td><span class="code-pill">{{ d.productoCodigo }}</span></td>
                      <td>{{ d.productoNombre }}</td>
                      <td>{{ d.cantidad }}</td>
                      <td>{{ d.costoUnitario | currencyMx }}</td>
                      <td>{{ d.subtotal | currencyMx }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      }
      <app-confirm-modal
        [open]="showConfirm()"
        title="Confirmar cancelación"
        message="¿Desea cancelar esta compra? Se revertirá el inventario."
        confirmLabel="Cancelar compra"
        (confirm)="cancel()"
        (cancel)="showConfirm.set(false)"
      />
    </div>
  `,
})
export class CompraDetailPage {
  private readonly service = inject(CompraService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthService);

  protected readonly item = signal<Compra | null>(null);
  protected readonly showConfirm = signal(false);
  private readonly folio = this.route.snapshot.paramMap.get('folio')!;

  constructor() {
    this.service.obtener(this.folio).subscribe((c) => this.item.set(c));
  }

  cancel(): void {
    this.service.cancelar(this.folio).subscribe(() => {
      this.showConfirm.set(false);
      this.service.obtener(this.folio).subscribe((c) => this.item.set(c));
    });
  }
}
