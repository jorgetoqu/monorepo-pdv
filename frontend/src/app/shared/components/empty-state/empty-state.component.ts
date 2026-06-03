import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { UiIconComponent } from '../../ui/ui-icon.component';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [UiIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="empty-state">
      <div class="empty-state__icon">
        <app-ui-icon name="empty" size="lg" />
      </div>
      <p class="empty-state__message">{{ message() }}</p>
      <ng-content />
    </div>
  `,
})
export class EmptyStateComponent {
  readonly message = input('¡Nada por aquí! Aún no hay registros.');
}
