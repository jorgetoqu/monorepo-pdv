import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge.component';
import { UiButtonComponent } from '../../../../shared/ui/ui-button.component';
import { DateTimeMxPipe } from '../../../../shared/pipes/date-time.pipe';
import { CategoriaService } from '../../data-access/categoria.service';
import { Categoria } from '../../models/categoria.model';

@Component({
  selector: 'app-categoria-list-page',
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
        title="Categorías"
        subtitle="Organiza el catálogo de productos por categorías."
      >
        @if (auth.isAdmin()) {
          <a routerLink="nueva" class="btn btn--primary">+ Nueva categoría</a>
        }
      </app-page-header>

      <div class="filter-toolbar">
        <input
          class="field-input field-input--search filter-toolbar__search"
          placeholder="Buscar por nombre…"
          [value]="busqueda()"
          (input)="onSearch($event)"
        />
        <button type="button" class="btn btn--ghost btn--sm" (click)="clearFilters()">Limpiar filtros</button>
      </div>

      @if (items().length === 0) {
        <app-empty-state message="¡Nada por aquí! Aún no tienes categorías registradas, puedes crear la primera con el botón Nueva categoría." />
      } @else {
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Estatus</th>
                <th>Fecha registro</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              @for (c of items(); track c.id) {
                <tr>
                  <td><span class="code-pill">{{ c.id }}</span></td>
                  <td>{{ c.nombre }}</td>
                  <td>{{ c.descripcion || '—' }}</td>
                  <td>
                    <app-status-badge
                      [label]="c.estatusValor"
                      [variant]="c.estatusValor === 'Activo' ? 'success' : 'neutral'"
                    />
                  </td>
                  <td>{{ c.fechaRegistro | dateTimeMx }}</td>
                  <td>
                    <div class="data-table__actions">
                      <app-ui-button variant="ghost" icon="eye" [iconOnly]="true" title="Ver detalle" [routerLink]="[c.id]" />
                      @if (auth.isAdmin()) {
                        <app-ui-button variant="ghost" icon="edit" [iconOnly]="true" title="Editar" [routerLink]="[c.id, 'editar']" />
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
export class CategoriaListPage {
  private readonly service = inject(CategoriaService);
  protected readonly auth = inject(AuthService);
  protected readonly pageSize = 20;

  protected readonly items = signal<Categoria[]>([]);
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
