import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { UiButtonComponent } from '../../../../shared/ui/ui-button.component';
import { ClienteService } from '../../data-access/cliente.service';
import { Cliente } from '../../models/cliente.model';

@Component({
  selector: 'app-cliente-list-page',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    PaginationComponent,
    EmptyStateComponent,
    StatusBadgeComponent,
    UiButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-content">
      <app-page-header title="Clientes" subtitle="Administra clientes para el punto de venta.">
        @if (auth.isAdmin()) {
          <a routerLink="nuevo" class="btn btn--primary">+ Nuevo cliente</a>
        }
      </app-page-header>
      <div class="filter-toolbar">
        <input
          class="field-input field-input--search filter-toolbar__search"
          placeholder="Buscar por nombre…"
          [value]="busqueda()"
          (input)="onSearch($event)"
        />
      </div>
      @if (items().length === 0) {
        <app-empty-state message="No hay clientes registrados." />
      } @else {
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Teléfono</th>
                <th>Tipo</th>
                <th>Estatus</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (c of items(); track c.id) {
                <tr>
                  <td>{{ c.nombre }}</td>
                  <td>{{ c.telefono || '—' }}</td>
                  <td>{{ c.esMostrador ? 'Mostrador' : 'Registrado' }}</td>
                  <td>
                    <app-status-badge
                      [label]="c.estatusValor"
                      [variant]="c.estatusValor === 'Activo' ? 'success' : 'neutral'"
                    />
                  </td>
                  <td>
                    @if (auth.isAdmin() && !c.esMostrador) {
                      <app-ui-button variant="ghost" icon="edit" [iconOnly]="true" title="Editar" [routerLink]="[c.id, 'editar']" />
                    }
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
export class ClienteListPage {
  protected readonly auth = inject(AuthService);
  private readonly service = inject(ClienteService);

  protected readonly items = signal<Cliente[]>([]);
  protected readonly page = signal(0);
  protected readonly totalPages = signal(0);
  protected readonly busqueda = signal('');

  constructor() {
    this.load();
  }

  protected onSearch(event: Event): void {
    this.busqueda.set((event.target as HTMLInputElement).value);
    this.page.set(0);
    this.load();
  }

  protected goPage(p: number): void {
    this.page.set(p);
    this.load();
  }

  private load(): void {
    this.service
      .listar({ page: this.page(), size: 20, busqueda: this.busqueda() || undefined })
      .subscribe((res) => {
        this.items.set(res.content);
        this.totalPages.set(res.totalPages);
      });
  }
}
