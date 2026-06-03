import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { UiButtonComponent } from '../../../../shared/ui/ui-button.component';
import { DateTimeMxPipe } from '../../../../shared/pipes/date-time.pipe';
import { ProveedorService } from '../../data-access/proveedor.service';
import { Proveedor } from '../../models/proveedor.model';

@Component({
  selector: 'app-proveedor-list-page',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    PaginationComponent,
    EmptyStateComponent,
    StatusBadgeComponent,
    DateTimeMxPipe,
    UiButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header
        title="Proveedores"
        subtitle="Administra los proveedores para el registro de compras."
      >
        @if (auth.isAdmin()) {
          <a routerLink="nuevo" class="btn btn--primary">+ Nuevo proveedor</a>
        }
      </app-page-header>

      <div class="filter-toolbar">
        <input
          class="field-input field-input--search filter-toolbar__search"
          placeholder="Buscar por nombre o folio…"
          [value]="busqueda()"
          (input)="onSearch($event)"
        />
        <button type="button" class="btn btn--ghost btn--sm" (click)="clearFilters()">Limpiar filtros</button>
      </div>

      @if (items().length === 0) {
        <app-empty-state message="¡Nada por aquí! Aún no tienes proveedores registrados, puedes crear el primero con el botón Nuevo proveedor." />
      } @else {
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Folio</th>
                <th>Nombre comercial</th>
                <th>Teléfono</th>
                <th>Contacto</th>
                <th>Estatus</th>
                <th>Fecha registro</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (p of items(); track p.folio) {
                <tr>
                  <td><span class="code-pill">{{ p.folio }}</span></td>
                  <td>{{ p.nombreComercial }}</td>
                  <td>{{ p.telefono || '—' }}</td>
                  <td>{{ p.contactoPrincipal || '—' }}</td>
                  <td>
                    <app-status-badge
                      [label]="p.estatusValor"
                      [variant]="p.estatusValor === 'Activo' ? 'success' : 'neutral'"
                    />
                  </td>
                  <td>{{ p.fechaRegistro | dateTimeMx }}</td>
                  <td>
                    <div class="data-table__actions">
                      <app-ui-button variant="ghost" icon="eye" [iconOnly]="true" title="Ver detalle" [routerLink]="[p.folio]" />
                      @if (auth.isAdmin()) {
                        <app-ui-button variant="ghost" icon="edit" [iconOnly]="true" title="Editar" [routerLink]="[p.folio, 'editar']" />
                      }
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
export class ProveedorListPage {
  private readonly service = inject(ProveedorService);
  protected readonly auth = inject(AuthService);
  protected readonly pageSize = 20;

  protected readonly items = signal<Proveedor[]>([]);
  protected readonly page = signal(0);
  protected readonly totalPages = signal(0);
  protected readonly totalElements = signal(0);
  protected readonly busqueda = signal('');

  constructor() {
    this.load(0);
  }

  onSearch(event: Event): void {
    this.busqueda.set((event.target as HTMLInputElement).value);
    this.load(0);
  }

  clearFilters(): void {
    this.busqueda.set('');
    this.load(0);
  }

  load(page: number): void {
    this.page.set(page);
    this.service.listar({ page, size: this.pageSize, busqueda: this.busqueda() || undefined }).subscribe((res) => {
      this.items.set(res.content);
      this.totalPages.set(res.totalPages);
      this.totalElements.set(res.totalElements);
    });
  }
}
