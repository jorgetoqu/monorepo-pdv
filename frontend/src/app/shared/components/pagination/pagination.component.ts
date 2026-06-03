import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Paginator, PaginatorState } from 'primeng/paginator';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [Paginator],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (totalElements() > 0) {
      <p-paginator
        styleClass="app-paginator"
        [first]="page() * pageSize()"
        [rows]="pageSize()"
        [totalRecords]="totalElements()"
        [showFirstLastIcon]="false"
        [showJumpToPageDropdown]="false"
        [showPageLinks]="true"
        [pageLinkSize]="5"
        [showCurrentPageReport]="true"
        currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} registros"
        (onPageChange)="onPageChange($event)"
      />
    }
  `,
})
export class PaginationComponent {
  readonly page = input(0);
  readonly totalPages = input(0);
  readonly totalElements = input(0);
  readonly pageSize = input(20);
  readonly pageChange = output<number>();

  onPageChange(event: PaginatorState): void {
    const rows = event.rows ?? this.pageSize();
    const first = event.first ?? 0;
    this.pageChange.emit(Math.floor(first / rows));
  }
}
