import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { UiButtonComponent } from '../../../../shared/ui/ui-button.component';
import { DateTimeMxPipe } from '../../../../shared/pipes/date-time.pipe';
import { UsuarioService } from '../../data-access/usuario.service';
import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-usuario-list-page',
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
        title="Usuarios"
        subtitle="Administra las cuentas de acceso al sistema."
      >
        @if (auth.isAdmin()) {
          <a routerLink="nuevo" class="btn btn--primary">+ Nuevo usuario</a>
        }
      </app-page-header>

      <div class="filter-toolbar">
        <input
          class="field-input field-input--search filter-toolbar__search"
          placeholder="Buscar por nombre o usuario…"
          [value]="busqueda()"
          (input)="onSearch($event)"
        />
        <button type="button" class="btn btn--ghost btn--sm" (click)="clearFilters()">Limpiar filtros</button>
      </div>

      @if (items().length === 0) {
        <app-empty-state message="¡Nada por aquí! Aún no tienes usuarios registrados." />
      } @else {
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Usuario</th>
                <th>Nombre</th>
                <th>Roles</th>
                <th>Estatus</th>
                <th>Fecha registro</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (u of items(); track u.id) {
                <tr>
                  <td><span class="code-pill">{{ u.id }}</span></td>
                  <td>{{ u.username }}</td>
                  <td>{{ u.nombre }}</td>
                  <td>{{ u.roles.join(', ') }}</td>
                  <td>
                    <app-status-badge
                      [label]="u.estatusValor"
                      [variant]="u.estatusValor === 'Activo' ? 'success' : 'neutral'"
                    />
                  </td>
                  <td>{{ u.fechaRegistro | dateTimeMx }}</td>
                  <td>
                    @if (auth.isAdmin()) {
                      <div class="data-table__actions">
                        <app-ui-button variant="ghost" icon="edit" [iconOnly]="true" title="Editar" [routerLink]="[u.id, 'editar']" />
                      </div>
                    }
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
export class UsuarioListPage {
  private readonly service = inject(UsuarioService);
  protected readonly auth = inject(AuthService);
  protected readonly pageSize = 20;

  protected readonly items = signal<Usuario[]>([]);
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
