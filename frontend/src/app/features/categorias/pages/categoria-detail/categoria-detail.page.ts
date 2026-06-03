import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { ConfirmModalComponent } from '../../../../shared/components/confirm-modal/confirm-modal.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { DateTimeMxPipe } from '../../../../shared/pipes/date-time.pipe';
import { CategoriaService } from '../../data-access/categoria.service';
import { Categoria } from '../../models/categoria.model';

@Component({
  selector: 'app-categoria-detail-page',
  standalone: true,
  imports: [RouterLink, PageHeaderComponent, StatusBadgeComponent, ConfirmModalComponent, DateTimeMxPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      @if (item()) {
        <app-page-header [title]="item()!.nombre" subtitle="Detalle de categoría">
          @if (auth.isAdmin()) {
            <a [routerLink]="['/categorias', item()!.id, 'editar']" class="btn btn--secondary">Editar</a>
            @if (item()!.estatusValor === 'Activo') {
              <button type="button" class="btn btn--danger" (click)="showConfirm.set(true)">Baja lógica</button>
            }
          }
        </app-page-header>
        <div class="card form-card">
          <dl class="detail-grid">
            <dt>ID</dt><dd><span class="code-pill">{{ item()!.id }}</span></dd>
            <dt>Nombre</dt><dd>{{ item()!.nombre }}</dd>
            <dt>Descripción</dt><dd>{{ item()!.descripcion || '—' }}</dd>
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
      <app-confirm-modal
        [open]="showConfirm()"
        title="Confirmar baja lógica"
        message="¿Desea dar de baja esta categoría? No aparecerá en nuevos registros."
        confirmLabel="Confirmar"
        (confirm)="deactivate()"
        (cancel)="showConfirm.set(false)"
      />
    </div>
  `,
})
export class CategoriaDetailPage {
  private readonly service = inject(CategoriaService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthService);

  protected readonly item = signal<Categoria | null>(null);
  protected readonly showConfirm = signal(false);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.obtener(id).subscribe((c) => this.item.set(c));
  }

  deactivate(): void {
    const c = this.item();
    if (!c) return;
    this.service.cambiarEstatus(c.id, 2).subscribe(() => {
      this.showConfirm.set(false);
      void this.router.navigate(['/categorias']);
    });
  }
}
